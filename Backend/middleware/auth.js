import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const JWT_SECRET = "YOUR_jwt__secret_here";

export default async function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Not find authorized. Token is missing",
    });
  }

  const token = authHeader.split(" ")[1];

  //verify
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select("-password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "user is not find",
      });
    }
    req.user = user;
    next();
  } catch (err) {
    console.error("JWT_METHOD failed here", err);
    return res.status(401).json({
      success: false,
      message: "Token invalid or expired",
    });
  }
}
