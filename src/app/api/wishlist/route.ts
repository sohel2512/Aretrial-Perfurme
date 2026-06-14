import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/wishlist — get user's wishlist
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ items: [] });
    }

    const userId = (session.user as any).id;
    const wishlist = await db.wishlistItem.findMany({
      where: { userId },
      include: {
        product: {
          select: {
            slug: true, name: true, subtitle: true, image: true,
            family: true, isLimited: true,
            sizes: { orderBy: { ml: "asc" } },
            _count: { select: { reviews: { where: { isApproved: true } } } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      items: wishlist.map(w => ({
        id: w.product.slug,
        name: w.product.name,
        subtitle: w.product.subtitle,
        image: w.product.image,
        family: w.product.family,
        isLimited: w.product.isLimited,
        price: w.product.sizes[0]?.price || 0,
        reviews: w.product._count.reviews,
      })),
    });
  } catch (error) {
    console.error("Wishlist GET error:", error);
    return NextResponse.json({ items: [] });
  }
}

// POST /api/wishlist — add to wishlist
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Login required" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { productId } = await request.json();

    const product = await db.product.findUnique({ where: { slug: productId } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await db.wishlistItem.upsert({
      where: { userId_productId: { userId, productId: product.id } },
      update: {},
      create: { userId, productId: product.id },
    });

    return NextResponse.json({ message: "Added to wishlist" });
  } catch (error) {
    console.error("Wishlist POST error:", error);
    return NextResponse.json({ error: "Failed to add to wishlist" }, { status: 500 });
  }
}

// DELETE /api/wishlist?product=slug — remove from wishlist
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Login required" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { searchParams } = new URL(request.url);
    const productSlug = searchParams.get("product");

    if (!productSlug) {
      return NextResponse.json({ error: "Product slug required" }, { status: 400 });
    }

    const product = await db.product.findUnique({ where: { slug: productSlug } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    await db.wishlistItem.deleteMany({
      where: { userId, productId: product.id },
    });

    return NextResponse.json({ message: "Removed from wishlist" });
  } catch (error) {
    console.error("Wishlist DELETE error:", error);
    return NextResponse.json({ error: "Failed to remove from wishlist" }, { status: 500 });
  }
}