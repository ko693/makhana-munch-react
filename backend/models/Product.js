const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  mrp: Number,
  weight: String,
  description: String,
  image: String,
  category: String,
  badge: String,
  specs: [String],
  stock: { type: Number, default: 0 }
});

module.exports = mongoose.model("Product", productSchema);