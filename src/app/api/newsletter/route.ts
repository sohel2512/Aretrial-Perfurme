import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

// POST /api/newsletter — subscribe to newsletter
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = newsletterSchema.parse(body);

    const subscriber = await db.newsletterSubscriber.upsert({
      where: { email: data.email },
      update: { isActive: true },
      create: { email: data.email },
    });

    return NextResponse.json({
      message: subscriber.createdAt.getTime() === subscriber.createdAt.getTime()
        ? "Welcome to ARISTIAL! You're now subscribed."
        : "Welcome back! Your subscription has been reactivated.",
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}

// DELETE /api/newsletter — unsubscribe
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    await db.newsletterSubscriber.update({
      where: { email },
      data: { isActive: false },
    });

    return NextResponse.json({ message: "You have been unsubscribed." });
  } catch (error) {
    return NextResponse.json({ error: "Unsubscribe failed" }, { status: 500 });
  }
}