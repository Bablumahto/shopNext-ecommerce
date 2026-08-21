const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv").config();

const connectDb = require("./config/db");
const userRoutes = require("./routes/authRoute");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// db connection
connectDb();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "process.env.FRONTEND_URI",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);
app.get("/", (req, res) => {
  res.send("hello from server");
});

// routes
app.use("/api/auth", userRoutes);
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payment", require("./routes/paymentRoute"));
app.use("/api/analytics", require("./routes/analyticsRoute"));

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
