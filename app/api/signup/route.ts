import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    console.log("➡️ Signup API hit");

    await connectDB();

    const body = await req.json();
    const { name, email, password, phone } = body;

    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { message: "Email already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
    });

    console.log("✅ User created:", newUser._id);

    const userSafe = newUser.toObject();
    delete userSafe.password;

    return NextResponse.json(
      { message: "Signup successful", user: userSafe },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("❌ Signup error:", err);
    return NextResponse.json(
      { message: "Signup failed", error: String(err) },
      { status: 500 }
    );
  }
}
