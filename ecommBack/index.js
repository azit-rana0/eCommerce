const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");

const authMiddleware = require("./middlewares/auth");
const userRoutes = require("./routes/user.route");
const productRoutes = require("./routes/product.route");
const cartRoutes = require("./routes/cart.route");

const app = express();

//// IGONRE BELOW BLOCK
app.use(
  cors({
    origin: ["http://localhost:5173", "https://your-production-domain.com"], // Your React app's origin
    credentials: true,
  })
);

dotenv.config();

// middleware
app.use(express.json());

//// IGONRE BELOW BLOCK
// const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173", // Your React app's origin
    credentials: true,
  })
);

// DB connection
mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("DB connection successfully"))
  .catch((err) => console.log("DB connection Error", err));

// Moduler routes
app.use("/api/v1/user", userRoutes);
app.use(authMiddleware); // do not move the middleware
app.use("/api/v1/product", productRoutes);
app.use("/api/v1/cart", cartRoutes);

// in booster class
app.get("/api/v1/auth", (req, res) => {
  const user = req.user;
  res.json({
    user: user,
    success: true,
  });
});

const portNo = process.env.PORT_NO || 8080;

app.listen(portNo, () => {
  console.log(`Server is up and running at port ${portNo}`);
});
