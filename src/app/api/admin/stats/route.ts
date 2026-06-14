import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/admin/stats — dashboard statistics
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      totalUsers,
      totalReviews,
      totalSubscribers,
      revenueResult,
    ] = await Promise.all([
      db.product.count(),
      db.product.count({ where: { isActive: true } }),
      db.order.count(),
      db.order.count({ where: { status: "pending" } }),
      db.user.count({ where: { role: "customer" } }),
      db.review.count({ where: { isApproved: true } }),
      db.newsletterSubscriber.count({ where: { isActive: true } }),
      db.order.aggregate({
        where: { status: { in: ["confirmed", "shipped", "delivered"] } },
        _sum: { total: true },
      }),
    ]);

    // Recent orders
    const recentOrders = await db.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { items: true },
    });

    // Top products by order count
    const topProducts = await db.orderItem.groupBy({
      by: ["productName"],
      _sum: { quantity: true, price: true },
      _count: true,
      orderBy: { _count: { id: "desc" } },
      take: 5,
    });

    // Recent reviews
    const recentReviews = await db.review.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        product: { select: { name: true, slug: true } },
      },
    });

    // Unread messages
    const unreadMessages = await db.contactMessage.count({
      where: { isRead: false },
    });

    return NextResponse.json({
      totalProducts,
      activeProducts,
      totalOrders,
      pendingOrders,
      totalUsers,
      totalReviews,
      totalSubscribers,
      totalRevenue: revenueResult._sum.total || 0,
      recentOrders,
      topProducts,
      recentReviews,
      unreadMessages,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}