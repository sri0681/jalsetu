// app/api/deliveries/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Delivery from "@/models/Delivery";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function GET(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const deliveries = await Delivery.find();
  return NextResponse.json(deliveries);
}

export async function POST(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const body = await req.json();

  // if body contains _id -> treat as update
  if (body._id) {
    const updated = await Delivery.findByIdAndUpdate(body._id, body, { new: true });
    return NextResponse.json(updated);
  }

  const delivery = await Delivery.create(body);
  return NextResponse.json(delivery, { status: 201 });
}
