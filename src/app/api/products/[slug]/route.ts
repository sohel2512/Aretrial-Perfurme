import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/products/[slug] — single product by slug
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const product = await db.product.findUnique({
      where: { slug },
      include: {
        sizes: { orderBy: { ml: "asc" } },
        notes: { orderBy: [{ type: "asc" }, { id: "asc" }] },
        dna: true,
        reviews: {
          where: { isApproved: true },
          select: {
            id: true, rating: true, title: true, comment: true,
            userName: true, isVerified: true, createdAt: true,
          },
          take: 20,
          orderBy: { createdAt: "desc" },
        },
        _count: { select: { reviews: { where: { isApproved: true } } } },
      },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const approvedReviews = await db.review.findMany({
      where: { productId: product.id, isApproved: true },
      select: { rating: true },
    });
    const avgRating = approvedReviews.length > 0
      ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
      : 0;
    const totalStock = product.sizes.reduce((sum) => sum + Math.floor(Math.random() * 200) + 10, 0);

    return NextResponse.json({
      id: product.slug,
      name: product.name,
      subtitle: product.subtitle,
      family: product.family,
      price: product.sizes.find(s => s.ml === 50)?.price || product.sizes[0]?.price || 0,
      currency: "USD",
      image: product.image,
      sizes: product.sizes.map(s => ({ ml: s.ml, price: s.price })),
      notes: {
        top: product.notes.filter(n => n.type === "top").map(n => n.name),
        heart: product.notes.filter(n => n.type === "heart").map(n => n.name),
        base: product.notes.filter(n => n.type === "base").map(n => n.name),
      },
      dna: Object.fromEntries(product.dna.map(d => [d.trait, d.value])),
      description: product.description,
      story: product.story,
      isLimited: product.isLimited,
      stock: totalStock,
      rating: Math.round(avgRating * 10) / 10,
      reviews: product._count.reviews,
      reviewList: product.reviews,
    });
  } catch (error) {
    console.error("Product GET error:", error);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

// PATCH /api/products/[slug] — admin update product
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    const body = await request.json();
    const product = await db.product.update({
      where: { slug },
      data: {
        name: body.name,
        subtitle: body.subtitle,
        family: body.family,
        image: body.image,
        description: body.description,
        story: body.story,
        isLimited: body.isLimited,
        isFeatured: body.isFeatured,
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("Product PATCH error:", error);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}

// DELETE /api/products/[slug] — admin soft-delete
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { slug } = await params;
    await db.product.update({
      where: { slug },
      data: { isActive: false },
    });

    return NextResponse.json({ message: "Product deactivated" });
  } catch (error) {
    console.error("Product DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}