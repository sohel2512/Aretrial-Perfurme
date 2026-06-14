import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const orderItemSchema = z.object({
  productId: z.string(),
  productName: z.string(),
  productImage: z.string(),
  sizeMl: z.number(),
  price: z.number(),
  quantity: z.number().min(1),
});

const orderSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  phone: z.string().optional(),
  address: z.string().min(5),
  city: z.string().min(2),
  country: z.string().default("US"),
  items: z.array(orderItemSchema).min(1),
  notes: z.string().optional(),
});

// POST /api/orders — create a new order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = orderSchema.parse(body);

    const session = await getServerSession(authOptions);
    const userId = session?.user ? (session.user as any).id : null;

    // Verify products exist and sizes are valid, resolve slugs to IDs
    const resolvedItems: { productId: string; productName: string; productImage: string; sizeMl: number; price: number; quantity: number }[] = [];
    for (const item of data.items) {
      const product = await db.product.findUnique({
        where: { slug: item.productId },
        include: { sizes: true },
      });
      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.productName} not found` },
          { status: 404 }
        );
      }
      const sizeMatch = product.sizes.find(s => s.ml === item.sizeMl);
      if (!sizeMatch) {
        return NextResponse.json(
          { error: `Size ${item.sizeMl}ml not available for ${item.productName}` },
          { status: 400 }
        );
      }
      resolvedItems.push({ ...item, productId: product.id });
    }

    const subtotal = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 350 ? 0 : 25;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const orderNumber = `ARS-${Date.now().toString(36).toUpperCase()}`;

    const order = await db.order.create({
      data: {
        orderNumber,
        userId,
        email: data.email,
        name: data.name,
        phone: data.phone,
        address: data.address,
        city: data.city,
        country: data.country,
        subtotal,
        shipping,
        tax: Math.round(tax * 100) / 100,
        total: Math.round(total * 100) / 100,
        notes: data.notes,
        status: "confirmed",
        items: {
          create: resolvedItems.map(item => ({
            productId: item.productId,
            productName: item.productName,
            productImage: item.productImage,
            sizeMl: item.sizeMl,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({
      id: order.orderNumber,
      email: order.email,
      name: order.name,
      status: order.status,
      subtotal: order.subtotal,
      shipping: order.shipping,
      tax: order.tax,
      total: order.total,
      items: order.items,
      createdAt: order.createdAt,
    }, { status: 201 });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("Order POST error:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

// GET /api/orders — list user's orders (or all for admin)
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = session.user as any;
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const where: any = {};
    if (user.role !== "admin") {
      where.userId = user.id;
    }
    if (status) {
      where.status = status;
    }

    const orders = await db.order.findMany({
      where,
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(orders.map(o => ({
      id: o.orderNumber,
      email: o.email,
      name: o.name,
      status: o.status,
      subtotal: o.subtotal,
      shipping: o.shipping,
      tax: o.tax,
      total: o.total,
      items: o.items,
      createdAt: o.createdAt,
      updatedAt: o.updatedAt,
    })));
  } catch (error) {
    console.error("Orders GET error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}