// app/api/reminders/list/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Reminder from "@/models/Reminder";
import { verifyTokenFromHeader } from "@/lib/auth";

export async function GET(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const userId = url.searchParams.get("userId");

  const filter: any = {};
  if (userId) filter.userId = userId;

  const reminders = await Reminder.find(filter).sort({ time: 1 });
  return NextResponse.json(reminders);
}
