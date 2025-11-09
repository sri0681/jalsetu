import { NextResponse } from "next/server";
import Contact from "@/models/Contact";
import { connectDB } from "@/lib/mongodb";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  await Contact.create({
    name: body.name,
    email: body.email,
    message: body.message
  });

  return NextResponse.json({ success: true });
}
