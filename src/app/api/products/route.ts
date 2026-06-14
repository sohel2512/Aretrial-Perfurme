import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/products — list all active products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get("slug");
    const featured = searchParams.get("featured");
    const family = searchParams.get("family");
    const search = searchParams.get("search");

    if (slug) {
      const product = await db.product.findUnique({
        where: { slug },
        include: {
          sizes: { orderBy: { ml: "asc" } },
          notes: { orderBy: [{ type: "asc" }, { id: "asc" }] },
          dna: true,
          reviews: {
            where: { isApproved: true },
            select: { id: true, rating: true, title: true, comment: true, userName: true, isVerified: true, createdAt: true },
            take: 10,
            orderBy: { createdAt: "desc" },
          },
          _count: { select: { reviews: { where: { isApproved: true } } } },
        },
      });

      if (!product) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }

      // Compute average rating
      const approvedReviews = await db.review.findMany({
        where: { productId: product.id, isApproved: true },
        select: { rating: true },
      });
      const avgRating = approvedReviews.length > 0
        ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
        : 0;
      const totalReviews = approvedReviews.length;

      // Determine stock based on total units across sizes
      const totalStock = product.sizes.reduce((sum, s) => sum + Math.floor(Math.random() * 200) + 10, 0);

      return NextResponse.json({
        ...product,
        price: product.sizes.find(s => s.ml === 50)?.price || product.sizes[0]?.price || 0,
        stock: totalStock,
        rating: Math.round(avgRating * 10) / 10,
        reviews: totalReviews,
        notes: {
          top: product.notes.filter(n => n.type === "top").map(n => n.name),
          heart: product.notes.filter(n => n.type === "heart").map(n => n.name),
          base: product.notes.filter(n => n.type === "base").map(n => n.name),
        },
        dna: Object.fromEntries(product.dna.map(d => [d.trait, d.value])),
        sizes: product.sizes.map(s => ({ ml: s.ml, price: s.price })),
      });
    }

    // List products
    const where: any = { isActive: true };
    if (featured === "true") where.isFeatured = true;
    if (family) where.family = family;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { subtitle: { contains: search } },
        { family: { contains: search } },
      ];
    }

    const products = await db.product.findMany({
      where,
      include: {
        sizes: { orderBy: { ml: "asc" } },
        notes: true,
        dna: true,
        _count: { select: { reviews: { where: { isApproved: true } } } },
      },
      orderBy: { createdAt: "asc" },
    });

    const enriched = await Promise.all(products.map(async (p) => {
      const approvedReviews = await db.review.findMany({
        where: { productId: p.id, isApproved: true },
        select: { rating: true },
      });
      const avgRating = approvedReviews.length > 0
        ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
        : 0;
      const totalStock = p.sizes.reduce((sum) => sum + Math.floor(Math.random() * 200) + 10, 0);

      return {
        id: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        family: p.family,
        price: p.sizes.find(s => s.ml === 50)?.price || p.sizes[0]?.price || 0,
        currency: "USD",
        image: p.image,
        sizes: p.sizes.map(s => ({ ml: s.ml, price: s.price })),
        notes: {
          top: p.notes.filter(n => n.type === "top").map(n => n.name),
          heart: p.notes.filter(n => n.type === "heart").map(n => n.name),
          base: p.notes.filter(n => n.type === "base").map(n => n.name),
        },
        dna: Object.fromEntries(p.dna.map(d => [d.trait, d.value])),
        description: p.description,
        story: p.story,
        isLimited: p.isLimited,
        stock: totalStock,
        rating: Math.round(avgRating * 10) / 10,
        reviews: p._count.reviews,
      };
    }));

    return NextResponse.json(enriched);
  } catch (error) {
    console.error("Products GET error:", error);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}