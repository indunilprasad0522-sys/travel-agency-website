import { db } from "@/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const destinations = await db.query.destinations.findMany();
    return NextResponse.json(destinations);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch destinations" }, { status: 500 });
  }
}
