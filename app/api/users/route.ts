// app/api/users/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function GET(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const users = await User.find().select("-password");
  return NextResponse.json(users);
}

// optional: create user (admin)
export async function POST(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const existing = await User.findOne({ email: body.email });
  if (existing) return NextResponse.json({ message: "Email exists" }, { status: 400 });

  const hashed = await (await import("@/lib/auth")).hashPassword(body.password);
  const user = await User.create({ ...body, password: hashed });
  const result = user.toObject();
  delete result.password;
  return NextResponse.json(result, { status: 201 });
}
