// app/api/reminders/set/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Reminder from "@/models/Reminder";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function POST(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  if (!body.userId || !body.time || !body.message) {
    return NextResponse.json({ message: "userId, time and message required" }, { status: 400 });
  }

  const reminder = await Reminder.create({
    userId: body.userId,
    time: new Date(body.time),
    message: body.message,
    status: body.status || "pending",
  });

  return NextResponse.json(reminder, { status: 201 });
}
