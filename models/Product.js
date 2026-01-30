const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number,
    default: 0, // percentage or fixed amount
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: { type: Date, default: Date.now() },
  modifiedAt: { type: Date, required: false },
});

module.exports = mongoose.model("Product", productSchema);
