import jwt from "jsonwebtoken";
import User from "../models/User.js";

function unauthorized(res) {
  res.clearCookie("token", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/" });
  return res.status(401).json({ message: "Your session has expired. Please sign in again." });
}

export const authMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) return unauthorized(res);

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return unauthorized(res);
  }

  try {
    req.user = await User.findById(decoded.userId).select("-password");
    if (!req.user) return unauthorized(res);
    return next();
  } catch (error) {
    console.error("Session lookup failed:", error.message);
    return res.status(500).json({ message: "Could not verify your session. Please try again." });
  }
};
