const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");


const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Root route (for quick test in browser/Postman)
app.get("/", (req, res) => {
  res.send("✅ Server is running on http://localhost:5000");
});

// Product Routes
app.use("/api/products", productRoutes);
app.use("/api/cart",cartRoutes);


// Start server on localhost:5000
const PORT = 5000;
app.listen(PORT, "localhost", () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
