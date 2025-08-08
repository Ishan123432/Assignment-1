import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/signup", async (req,res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ error: "User exists" });
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash: hash });
  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET);
  res.json({ token });
});

router.post("/login", async (req,res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing" });
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Invalid" });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: "Invalid" });
  const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET);
  res.json({ token });
});

export default router;
