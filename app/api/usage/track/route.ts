// app/api/usage/track/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Usage from "@/models/Usage";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function POST(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  if (!body.userId || typeof body.amountLiters !== "number") {
    return NextResponse.json({ message: "userId and amountLiters required" }, { status: 400 });
  }

  const usage = await Usage.create({
    userId: body.userId,
    amountLiters: body.amountLiters,
    date: body.date ? new Date(body.date) : new Date(),
    notes: body.notes || "",
  });

  return NextResponse.json(usage, { status: 201 });
}
