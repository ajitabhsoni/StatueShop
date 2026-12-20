const mongoose = require("mongoose");

const statusHistorySchema = new mongoose.Schema({
  status: { type: String, required: true },
  changedAt: { type: Date, default: Date.now },
});

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    price: Number,
    image: String,
    color: { type: String, default: "" }, // <-- naya

    quantity: Number,
  }],
  shippingAddress: {
    fullName: String,
    phone: String,
    addressLine: String,
    city: String,
    state: String,
    pincode: String,
  },
  paymentMode: { type: String, enum: ["COD", "ONLINE"], required: true },
  paymentStatus: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  cashfreeOrderId: String,
  paymentSessionId: String,
  merchantOrderId: String,
  totalAmount: { type: Number, required: true },
  orderStatus: { type: String, default: "Placed" },
  statusHistory: [statusHistorySchema], // naya
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);