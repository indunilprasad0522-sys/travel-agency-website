import { db } from "@/db";
import { bookings } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allBookings = await db.query.bookings.findMany({
      columns: {
        bookingDate: true,
      },
    });
    return NextResponse.json(allBookings);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newBooking = await db.insert(bookings).values({
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      packageId: body.packageId,
      bookingDate: body.bookingDate,
      status: "pending",
    }).returning();
    return NextResponse.json(newBooking[0]);
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
