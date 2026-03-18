import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: { id: string };
}

export const verifyToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const token = req.header("Authorization")?.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Access Denied: No Token Provided!" });
    return;
  }

  try {
    // using process.env.JWT_SECRET or fallback for dev
    const secret = process.env.JWT_SECRET || "fallback_secret";
    const verified = jwt.verify(token, secret) as { id: string };
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid Token" });
  }
};
