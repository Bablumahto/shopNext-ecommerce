const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");

const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalOrders = await Order.countDocuments({});

    const orders = await Order.find({});

    const totalRevenueData = orders.reduce(
      (acc, order) => acc + order.totalAmount,
      0,
    );

    res.json({
      totalOrders,
      totalProducts,
      totalUsers,
      totalRevenue: totalRevenueData,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAdminStats };
