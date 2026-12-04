import { db } from "@/db";
import { tourPackages } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allPackages = await db.query.tourPackages.findMany();
    return NextResponse.json(allPackages);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch packages" }, { status: 500 });
  }
}
