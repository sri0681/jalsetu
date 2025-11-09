// app/api/usage/analytics/route.ts
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Usage from "@/models/Usage";
import { verifyTokenFromHeader } from "@/lib/auth";
import mongoose from "mongoose";

export async function GET(req: Request) {
  await connectDB();
  const auth = verifyTokenFromHeader(req);
  if (!auth) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  const url = new URL(req.url);
  const from = url.searchParams.get("from"); // ISO date
  const to = url.searchParams.get("to");

  const match: any = {};
  if (from || to) {
    match.date = {};
    if (from) match.date.$gte = new Date(from);
    if (to) match.date.$lte = new Date(to);
  }

  // Example aggregation: total liters per day
  const agg = [
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          day: { $dayOfMonth: "$date" },
        },
        totalLiters: { $sum: "$amountLiters" },
        count: { $sum: 1 },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } },
  ];

  const results = await Usage.aggregate(agg as any);
  return NextResponse.json(results);
}
