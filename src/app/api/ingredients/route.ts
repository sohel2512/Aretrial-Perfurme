import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const ingredients = await db.ingredient.findMany({ orderBy: { name: "asc" } });
    return NextResponse.json(ingredients.map(i => ({
      name: i.name,
      image: i.image,
      description: i.description,
      origin: i.origin,
      note: i.noteType as 'top' | 'heart' | 'base',
    })));
  } catch (error) {
    console.error("Ingredients error:", error);
    return NextResponse.json({ error: "Failed to fetch ingredients" }, { status: 500 });
  }
}