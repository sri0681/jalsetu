import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { comparePassword, signToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    console.log("➡️ Login API hit");

    // Connect DB
    await connectDB();
    console.log("✅ MongoDB connected successfully");

    // Read request body
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Validate password
    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ Increase session version (logs out old sessions)
    user.sessionVersion = (user.sessionVersion || 1) + 1;
    await user.save();

    // ✅ Create new token with session version included
    const token = signToken({
      id: user._id,
      email: user.email,
      role: user.role,
      v: user.sessionVersion
    });

    console.log("✅ Login successful for:", user.email);

    return NextResponse.json({
      message: "Login successful",
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err: any) {
    console.error("❌ Server error:", err);
    return NextResponse.json(
      { message: "Login failed", error: String(err) },
      { status: 500 }
    );
  }
}
