import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Create token with fallback secret to avoid TS errors
export function signToken(payload: any) {
  return jwt.sign(payload, process.env.JWT_SECRET || "", {
    expiresIn: "7d"
  });
}

// Read token from Authorization header and verify it
export function verifyTokenFromHeader(req: Request) {
  try {
    const header = req.headers.get("authorization") || "";
    if (!header) return null;

    const token = header.split(" ")[1] || header;
    if (!token) return null;

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "") as any;
    return decoded;
  } catch (err) {
    return null;
  }
}

// Hash the password
export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 10);
}

// Compare password with hashed
export async function comparePassword(password: string, hashed: string) {
  return await bcrypt.compare(password, hashed);
}
