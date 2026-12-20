require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const demoReviews = [
  { name: "Rahul Sharma", title: "Bahut sundar idol", rating: 5, comment: "Glow kamaal ka hai, raat me bahut accha lagta hai. Packaging bhi solid thi.", images: [], verified: true },
  { name: "Priya Verma", title: "Worth it", rating: 4, comment: "Quality acchi hai, thoda chhota laga par overall satisfied.", images: [], verified: true },
  { name: "Amit Patel", title: "Divine look", rating: 5, comment: "Maine mandir me rakha hai, sabko bahut pasand aaya. Radium glow clear hai.", images: [], verified: true },
  { name: "Sneha Iyer", title: "Accha product", rating: 4, comment: "Finish smooth hai, delivery time par mila. Paisa vasool.", images: [], verified: true },
  { name: "Vikram Singh", title: "Must buy", rating: 5, comment: "Flipkart/Amazon se bhi accha quality hai. Trust karke lo.", images: [], verified: true },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);
  const products = await Product.find();
  for (const p of products) {
    if (!p.reviews || p.reviews.length === 0) {
      p.reviews = demoReviews;
      await p.save();
      console.log("Reviews added:", p.name);
    }
  }
  console.log("Done");
  process.exit();
}
run().catch(console.error);