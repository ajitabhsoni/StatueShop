const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const router = express.Router();
const multer = require("multer");
const path = require("path");
// public — sab products
router.get("/", async (req, res) => {
  const { search, category, sort } = req.query;
  let query = {};
  if (search) query.name = { $regex: search, $options: "i" };
  if (category) query.category = category;

  let sortOption = { createdAt: -1 };
  if (sort === "low") sortOption = { price: 1 };
  if (sort === "high") sortOption = { price: -1 };

  const products = await Product.find(query).sort(sortOption);
  res.json(products);
});

// public — ek product
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
});

// review add — sirf delivered buyer ya admin
router.post("/:id/reviews", auth, async (req, res) => {
  const { name, title, rating, comment, images } = req.body;
  if (!name || !rating || !comment)
    return res.status(400).json({ message: "Name, rating aur comment zaroori hai" });

  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const isAdmin = req.user.role === "admin";

  // buyer check: is user ka koi Delivered order ho jisme ye product ho
  let verified = false;
  if (!isAdmin) {
    const delivered = await Order.findOne({
      user: req.user.id,
      orderStatus: "Delivered",
      "items.product": product._id,
    });
    if (!delivered) {
      return res.status(403).json({
        message: "Review sirf delivered order ke baad hi de sakte ho",
      });
    }
    verified = true;
  }

  product.reviews.push({
    name, title, rating: Number(rating), comment,
    images: images || [], verified: isAdmin ? true : verified,
    user: req.user.id,
  });
  await product.save();
  res.json(product);
});

// user — check karo kaunse products pe wo review kar sakta hai
router.get("/:id/can-review", auth, async (req, res) => {
  if (req.user.role === "admin") return res.json({ canReview: true, isAdmin: true });
  const delivered = await Order.findOne({
    user: req.user.id,
    orderStatus: "Delivered",
    "items.product": req.params.id,
  });
  res.json({ canReview: !!delivered, isAdmin: false });
});

// admin — add / update / delete
router.post("/", auth, admin, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

router.put("/:id", auth, admin, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete("/:id", auth, admin, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "-")),
});
const upload = multer({ storage });

// Multiple images upload route (Admin only)
router.post("/upload", auth, admin, upload.array("images", 10), (req, res) => {
  const urls = req.files.map((f) => `/uploads/${f.filename}`);
  res.json({ urls });
});

module.exports = router;