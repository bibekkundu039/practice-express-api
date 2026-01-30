const Product = require("../models/Product");

const getProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });

  res.status(200).json({
    status: 200,
    message: "Success",
    result: products,
  });
};

const createProduct = async (req, res) => {
  const payload = req.body;
  await Product.create(payload);

  res.status(201).json({
    status: 201,
    message: "Product created successfully",
    result: payload,
  });
};

const updateProduct = async (req, res) => {
  const { id } = req.params;
  const payload = req.body;
  await Product.findOneAndUpdate({ _id: id }, { $set: payload });

  res.status(200).json({
    status: 200,
    message: "Product updated successfully",
    result: await Product.findOne({ _id: id }),
  });
};

const deleteProduct = async (req, res) => {
  const { id } = req.params;
  const product = await Product.findOneAndDelete({ _id: id });

  res.status(200).json({
    status: 200,
    message: "Product deleted successfully",
    result: product,
  });
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
