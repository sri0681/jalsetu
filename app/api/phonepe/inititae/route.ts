import { NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import Order from "@/models/Order"

export async function POST(req: Request) {
  try {
    await connectDB()

    // Read JSON safely
    let body
    try {
      body = await req.json()
    } catch (err) {
      return NextResponse.json(
        { message: "Invalid or empty JSON body" },
        { status: 400 }
      )
    }

    const { amount } = body

    if (!amount) {
      return NextResponse.json(
        { message: "Amount is required" },
        { status: 400 }
      )
    }

    // Create order
    const order = await Order.create({
      amount,
      status: "initiated"
    })

    return NextResponse.json({
      orderId: order._id,
      redirectUrl:
        process.env.PHONEPE_MOCK_REDIRECT ||
        "https://phonepe-mock.example.com/checkout"
    })
  } catch (err: any) {
    console.error("Payment error:", err)
    return NextResponse.json(
      { message: "Error processing payment", error: err.message },
      { status: 500 }
    )
  }
}
