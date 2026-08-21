const Order = require("../models/Order");

// create new order
const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body;
    if (!items || !totalAmount || !address) {
      return res.status(400).json({ message: "invalid order data" });
    } else {
      const order = new Order({
        user: req.user._id,
        items,
        totalAmount,
        address,
        paymentId,
      });

      await order.save();
      // const message = `Dear ${req.user.name}, \n\n Thankyou! for your order.`;
      // await sendEmail(req.user.email, "order created", message);

      res.status(201).json({ message: "Order created successfully", order });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "error creating order" });
  }
};

// get my orders
const myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(
      "items.productId",
      "name price",
    );
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "error getting all my orders" });
  }
};

// get all order for admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate("user", "id name");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "error getting all my orders" });
  }
};

// update order
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    console.log("Order ID:", req.params.id);
    console.log("Status:", status);

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    console.error("UPDATE ORDER STATUS ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  myOrders,
  updateOrderStatus,
  getOrders,
};
