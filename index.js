const mongoose = require("mongoose");
const connectDB = mongoose.connect("mongodb://localhost:27017/demo-rest-api");
connectDB
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.log("Database connection failed", err.message);
    process.exit(1);
  });

const express = require("express");
const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("./modules/product");
const app = express();
app.listen(8080, () =>
  console.log("Server is running on http://localhost:8080"),
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/product", getProducts);
app.post("/product", createProduct);
app.put("/product/:id", updateProduct);
app.delete("/product/:id", deleteProduct);
