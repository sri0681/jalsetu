import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ✅ Hash a password
export async function hashPassword(password: string) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// ✅ Compare plain password with hashed password
export async function comparePassword(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed);
}

// ✅ Sign JWT token
export function signToken(payload: any, expiresIn = "7d") {
  return jwt.sign(payload, process.env.JWT_SECRET || "supersecretkey", { expiresIn });
}

// ✅ Verify JWT from headers
export function verifyTokenFromHeader(req: Request) {
  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) return null;
    const token = authHeader.split(" ")[1];
    return jwt.verify(token, process.env.JWT_SECRET || "supersecretkey");
  } catch (err) {
    return null;
  }
}
