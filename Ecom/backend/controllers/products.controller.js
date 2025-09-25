const Product = require("../models/products");

// GET all products (with optional filters)
exports.getProducts = async (req, res) => {
  try {
    let products = await Product.find();

    // Filter by category
    if (req.query.category) {
      products = products.filter(
        (p) => p.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    // Sort by price
    if (req.query.sort === "low-high") {
      products.sort((a, b) => a.price - b.price);
    } else if (req.query.sort === "high-low") {
      products.sort((a, b) => b.price - a.price);
    }

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST add a new product
exports.addProduct = async (req, res) => {
  try {
    const { name, price, description, category } = req.body;
    const newProduct = new Product({ name, price, description, category });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT update a product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description, category } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { name, price, description, category },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (error) {
    return res.status(404).json({ message: error.message });
  }
};

// DELETE a product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product Deleted Successfully!" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
