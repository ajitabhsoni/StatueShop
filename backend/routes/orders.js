const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const crypto = require("crypto");
const router = express.Router();

// place order
router.post("/", auth, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMode,
            razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart empty" });

    // Server-side price calculation + stock check
    let totalAmount = 0;
    const validatedItems = [];
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(400).json({ message: `Product missing: ${item.name}` });
      if (product.stock < item.quantity)
        return res.status(400).json({ message: `Only ${product.stock} left for ${product.name}` });

      totalAmount += product.price * item.quantity;
      validatedItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0] || "",
        color: item.color || "", // <-- naya

        quantity: item.quantity,
      });
    }

    // ONLINE payment — signature verify karo
    let paymentStatus = "Pending";
    if (paymentMode === "ONLINE") {
      if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature)
        return res.status(400).json({ message: "Payment details missing" });

      const sign = razorpayOrderId + "|" + razorpayPaymentId;
      const expected = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
        .update(sign)
        .digest("hex");

      if (expected !== razorpaySignature)
        return res.status(400).json({ message: "Payment verification failed" });

      paymentStatus = "Paid";
    }

    const orderNumber = "SHIV" + Date.now().toString().slice(-8);

    const order = await Order.create({
      orderNumber,
      user: req.user.id,
      items: validatedItems,
      shippingAddress,
      paymentMode,
      totalAmount,
      paymentStatus,
      razorpayOrderId,
      razorpayPaymentId,
      statusHistory: [{ status: "Placed" }],
    });

    // stock decrement
    for (const item of validatedItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    res.json(order);
  } catch (err) {
    console.error("Order create error:", err);
    res.status(500).json({ message: err.message });
  }
});

// user apni orders
router.get("/my-orders", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

// user ek order receipt
router.get("/:id", auth, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.user.toString() !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ message: "Forbidden" });
  res.json(order);
});

// admin — sab orders
router.get("/", auth, admin, async (req, res) => {
  const orders = await Order.find().populate("user", "name email phone").sort({ createdAt: -1 });
  res.json(orders);
});

// admin — status update + COD Delivered pe Paid
const VALID_STATUSES = ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"];
router.put("/:id/status", auth, admin, async (req, res) => {
  try {
    const { orderStatus } = req.body;
    if (!VALID_STATUSES.includes(orderStatus))
      return res.status(400).json({ message: "Invalid status" });

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.orderStatus = orderStatus;

    if (orderStatus === "Delivered" && order.paymentMode === "COD") {
      order.paymentStatus = "Paid";
    }

    order.statusHistory.push({ status: orderStatus });
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// admin — payment status manual update
router.put("/:id/payment", auth, admin, async (req, res) => {
  const { paymentStatus } = req.body;
  if (!["Pending", "Paid", "Failed"].includes(paymentStatus))
    return res.status(400).json({ message: "Invalid payment status" });
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { paymentStatus },
    { returnDocument: "after" }
  );
  res.json(order);
});

module.exports = router;