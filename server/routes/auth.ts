import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

// REGISTER
router.post("/register", async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    const newUser = new User({ username, email, password });
    const savedUser = await newUser.save();
    
    // Create token
    const token = jwt.sign({ id: savedUser._id }, JWT_SECRET, { expiresIn: "7d" });
    
    res.status(201).json({ token, user: { id: savedUser._id, username: savedUser.username, email: savedUser.email } });
  } catch (err) {
    res.status(500).json({ message: "Error registering user", error: err });
  }
});

// LOGIN
router.post("/login", async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ email });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const validPassword = await bcrypt.compare(password, user.password!);
    if (!validPassword) {
      res.status(400).json({ message: "Wrong password" });
      return;
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
    
    res.status(200).json({ token, user: { id: user._id, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: "Error logging in", error: err });
  }
});

export default router;
