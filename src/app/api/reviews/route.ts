import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const reviewSchema = z.object({
  productId: z.string(),
  rating: z.number().min(1).max(5),
  title: z.string().min(3).max(100),
  comment: z.string().max(1000).optional(),
});

// GET /api/reviews?product=slug — get reviews for a product
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productSlug = searchParams.get("product");

    if (!productSlug) {
      return NextResponse.json({ error: "Product slug required" }, { status: 400 });
    }

    const product = await db.product.findUnique({ where: { slug: productSlug } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const reviews = await db.review.findMany({
      where: { productId: product.id, isApproved: true },
      select: {
        id: true, rating: true, title: true, comment: true,
        userName: true, isVerified: true, createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // Compute stats
    const allReviews = await db.review.findMany({
      where: { productId: product.id, isApproved: true },
      select: { rating: true },
    });
    const avgRating = allReviews.length > 0
      ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
      : 0;

    const distribution = [5, 4, 3, 2, 1].map(rating => ({
      rating,
      count: allReviews.filter(r => r.rating === rating).length,
    }));

    return NextResponse.json({
      reviews,
      stats: {
        average: Math.round(avgRating * 10) / 10,
        total: allReviews.length,
        distribution,
      },
    });
  } catch (error) {
    console.error("Reviews GET error:", error);
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

// POST /api/reviews — create a review
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = reviewSchema.parse(body);

    const session = await getServerSession(authOptions);
    const userId = session?.user ? (session.user as any).id : null;
    const userName = session?.user?.name || body.userName || "Anonymous";

    const product = await db.product.findUnique({ where: { slug: data.productId } });
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Check for duplicate review from same user
    if (userId) {
      const existing = await db.review.findFirst({
        where: { productId: product.id, userId },
      });
      if (existing) {
        return NextResponse.json({ error: "You have already reviewed this product" }, { status: 409 });
      }
    }

    const review = await db.review.create({
      data: {
        productId: product.id,
        userId,
        userName,
        rating: data.rating,
        title: data.title,
        comment: data.comment,
        isVerified: !!userId,
      },
    });

    return NextResponse.json({
      id: review.id,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
      userName: review.userName,
      isVerified: review.isVerified,
      createdAt: review.createdAt,
    }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("Reviews POST error:", error);
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}