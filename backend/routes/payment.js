const express = require("express");
const { Cashfree } = require("cashfree-pg");
const Product = require("../models/Product");
const Order = require("../models/Order");
const auth = require("../middleware/authMiddleware");
const router = express.Router();

// Cashfree initialize (v5+)
const cashfree = new Cashfree(
  Cashfree.SANDBOX, // Live pe Cashfree.PRODUCTION
  process.env.CASHFREE_CLIENT_ID,
  process.env.CASHFREE_CLIENT_SECRET
);

// Server-side amount calculation
async function calculateTotal(items) {
  let total = 0;
  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product) throw new Error(`Product not found: ${item.name}`);
    if (product.stock < item.quantity)
      throw new Error(`Only ${product.stock} left for ${product.name}`);
    total += product.price * item.quantity;
  }
  return total;
}

// Create Cashfree order
router.post("/create-order", auth, async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    if (!items || items.length === 0)
      return res.status(400).json({ message: "Cart empty" });

    const total = await calculateTotal(items);
    const orderId = "SHIV" + Date.now().toString().slice(-10);

    // DB me order save karo (Pending)
    const order = await Order.create({
      orderNumber: orderId,
      user: req.user.id,
      items: items.map((it) => ({
        product: it.product,
        name: it.name,
        price: it.price,
        image: it.image || "",
        color: it.color || "",
        quantity: it.quantity,
      })),
      shippingAddress,
      paymentMode: "ONLINE",
      paymentStatus: "Pending",
      totalAmount: total,
      cashfreeOrderId: orderId,
      statusHistory: [{ status: "Placed" }],
    });

    // Cashfree order request
    const request = {
      order_amount: total,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: req.user.id,
        customer_phone: shippingAddress?.phone || "9999999999",
      },
      order_meta: {
        return_url: `${process.env.FRONTEND_URL}/payment/callback?orderId=${order._id}`,
      },
    };

    const response = await cashfree.PGCreateOrder(request);
    const paymentSessionId = response.data.payment_session_id;

    order.paymentSessionId = paymentSessionId;
    await order.save();

    res.json({
      orderId: order._id,
      paymentSessionId,
      cashfreeOrderId: orderId,
    });
  } catch (err) {
    console.error("Cashfree create-order error:", err?.response?.data || err.message);
    res.status(400).json({ message: err?.response?.data?.message || err.message });
  }
});

// Verify payment (callback ke baad frontend se call hoga)
router.post("/verify", auth, async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Cashfree se order status fetch karo
    const response = await cashfree.PGFetchOrder(order.cashfreeOrderId);
    const status = response.data.order_status;

    if (status === "PAID") {
      order.paymentStatus = "Paid";
      // stock decrement
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -item.quantity },
        });
      }
      await order.save();
      return res.json({ verified: true, order });
    }

    order.paymentStatus = status === "FAILED" ? "Failed" : "Pending";
    await order.save();
    res.json({ verified: false, status });
  } catch (err) {
    console.error("Cashfree verify error:", err?.response?.data || err.message);
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;