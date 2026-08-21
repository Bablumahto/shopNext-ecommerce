const createdOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        message: "Invalid amount",
      });
    }

    // Student/Test payment
    const order = {
      id: `TEST_${Date.now()}`,
      amount: amount,
      currency: "INR",
      status: "paid",
      paymentMethod: "student_bypass",
    };

    res.status(201).json({
      success: true,
      message: "Test payment successful",
      order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const verifyPayment = async (req, res) => {
  try {
    // No Razorpay signature verification required
    res.status(200).json({
      success: true,
      message: "Test payment verified successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createdOrder,
  verifyPayment,
};
