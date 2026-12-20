const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: { type: String, default: "" },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  images: [String],
  verified: { type: Boolean, default: false },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: Number,
  description: { type: String, default: "" },
  images: [String],
   colors: [String],
  category: { type: String, default: "Shiva Statues" },
  stock: { type: Number, default: 10 },
  glowFeature: { type: Boolean, default: true },
  reviews: [reviewSchema],
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);