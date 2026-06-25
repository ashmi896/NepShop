const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const dashboardRoutes = require(
  "./routes/dashboardRoutes"
);
const couponRoutes = require(
  "./routes/couponRoutes"
);
const path = require("path");
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);
app.use(
  "/api/dashboard",
  dashboardRoutes
);
app.use(
  "/api/coupons",
  couponRoutes
);
app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "/uploads")
  )
);
app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});