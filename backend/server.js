const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Product = require("./models/Product");
const Order = require("./models/Order");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Makhana Munch Backend is Running!");
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "success",
    message: "Backend is working!"
  });
});

// Get all products
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new order
app.post("/api/orders", async (req, res) => {
  try {
    const { customerName, phone, address, items } = req.body;

    if (!customerName || !phone || !address || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Please provide all required order details."
      });
    }

    const totalAmount = items.reduce(
      (total, item) => total + Number(item.price) * Number(item.quantity),
      0
    );

    const order = new Order({
      customerName,
      phone,
      address,
      items,
      totalAmount
    });

    await order.save();

    res.status(201).json({
      status: "success",
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start server
async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB Connected Successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log("MongoDB Connection Error:", error.message);
  }
}

startServer();