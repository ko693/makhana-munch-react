require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Classic Salted",
    slug: "classic-salted",
    price: 119,
    mrp: 149,
    weight: "70g Pack",
    description: "Slow-roasted to airy perfection with hand-harvested Himalayan pink rock salt. Pure, minimalist, and naturally crunchy.",
    image: "/images/classic-salted.jpg",
    category: "Pure & Simple",
    badge: "Bestseller",
    specs: ["Himalayan Pink Salt", "100% Vegan", "Gluten-Free"]
  },
  {
    name: "Peri Peri",
    slug: "peri-peri",
    price: 129,
    mrp: 159,
    weight: "70g Pack",
    description: "Infused with smoky bird's eye chillies, aromatic garlic, and citrus zing. The ultimate spicy guilt-free snack for movies and parties.",
    image: "/images/peri-peri.jpg",
    category: "Bold & Tangy",
    badge: "Spicy Hit 🔥",
    specs: ["Smoky Chilli Zing", "Zero Palm Oil", "High Fiber"]
  },
  {
    name: "Cream & Onion",
    slug: "cream-and-onion",
    price: 129,
    mrp: 159,
    weight: "70g Pack",
    description: "A creamy, savory blend of sweet garden herbs, fresh chives, and mellow onion dusted over crispy roasted lotus seeds.",
    image: "/images/cream-and-onion.jpg",
    category: "Herb Seasoned",
    badge: "Crowd Favourite",
    specs: ["Garden Herb Blend", "Kid-Friendly", "Rich in Calcium"]
  },
  {
    name: "Pudina Makhana",
    slug: "pudina",
    price: 129,
    mrp: 159,
    weight: "70g Pack",
    description: "Authentic Indian chatpata zing made with sun-dried garden mint leaves, Himalayan black salt, and hand-roasted cumin seeds.",
    image: "/images/pudina.jpg",
    category: "Desi Chatpata",
    badge: "Fresh Mint 🍃",
    specs: ["Sun-Dried Mint", "Digestive Herb", "Tangy Zing"]
  },
  {
    name: "All-4 Flavour Discovery Box",
    slug: "combo-pack",
    price: 449,
    mrp: 596,
    weight: "4 x 70g Packs",
    description: "Experience Classic Salted, Peri Peri, Cream & Onion, and Pudina together.",
    category: "Combo Pack",
    badge: "Save ₹147",
    specs: []
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const operations = products.map(product => ({
      updateOne: {
        filter: { slug: product.slug },
        update: { $set: product },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);

    console.log("Products saved successfully!");
    console.log(result);

  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedProducts();