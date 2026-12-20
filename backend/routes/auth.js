const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Missing fields" });

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email already registered" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, phone, password: hashed });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, name: user.name, role: user.role });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token, name: user.name, role: user.role });
});

// ek baar chalao
router.post("/seed-admin", async (req, res) => {
  const existing = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (existing) return res.json({ message: "Admin exists" });

  const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
  await User.create({ name: "Admin", email: process.env.ADMIN_EMAIL, password: hashed, role: "admin" });
  res.json({ message: "Admin created" });
});

module.exports = router;