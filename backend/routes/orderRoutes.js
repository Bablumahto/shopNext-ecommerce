const express = require("express");
const protect = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const {
  createOrder,
  getOrders,
  updateOrderStatus,
  myOrders,
} = require("../controller/orderController");

const router = express.Router();

router.route("/").post(protect, createOrder).get(protect, admin, getOrders);
router.route("/my-orders").get(protect, myOrders);
router.route("/:id/status").put(protect, admin, updateOrderStatus);

module.exports = router;
