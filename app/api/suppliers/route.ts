// app/api/suppliers/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Supplier from "@/models/Supplier";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function GET(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const suppliers = await Supplier.find();
  return NextResponse.json(suppliers);
}

export async function POST(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const supplier = await Supplier.create(body);
  return NextResponse.json(supplier, { status: 201 });
}
