import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import { verifyTokenFromHeader } from "@/lib/auth";

// Generate unique orderId
function generateOrderId() {
  return 'ORD-' + Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 9);
}

export async function POST(req: Request) {
  await connectDB();

  // ✅ Clone request to safely read body
  let body: any;
  try {
    const clonedReq = req.clone();
    body = await clonedReq.json();
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Invalid request body", error: err?.message },
      { status: 400 }
    );
  }

  const { amount } = body;
  if (!amount || amount <= 0) {
    return NextResponse.json({ success: false, message: "Invalid amount" }, { status: 400 });
  }

  // ✅ Verify JWT from headers
  const auth: any = verifyTokenFromHeader(req);
  if (!auth || !auth.id) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const orderId = generateOrderId();
    const newOrder = await Order.create({
      user: auth.id,
      amount,
      status: "initiated",
      orderId
    });

    return NextResponse.json(
      { success: true, message: "Order created successfully", orderId: newOrder.orderId },
      { status: 201 }
    );

  } catch (err: any) {
    console.error("Order Create Error:", err);
    // Retry once if rare duplicate orderId occurs
    if (err.code === 11000 && err.keyPattern?.orderId) return POST(req);
    return NextResponse.json({ success: false, message: "Server error", error: err?.message }, { status: 500 });
  }
}
