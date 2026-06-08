const { Payment, Order, User, Service } = require("../models");

module.exports = {
  createPayment: async (req, res) => {
    try {
      const { order_id, method } = req.body;

      const payment = await Payment.create({
        order_id: order_id,
        method: method,
      });

      res.status(201).json({
        message: "Payment success",
        data: payment,
      });
    } catch (error) {
      console.error("Payment error:", error);
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  },

  getAllPayments: async (req, res) => {
    try {
      const payments = await Payment.findAll({
        include: [
          {
            model: Order,
            include: [
              { model: User, attributes: ["name", "email"] },
              { model: Service, attributes: ["name", "price"] },
            ],
          },
        ],
        order: [["createdAt", "DESC"]],
      });
      res.json({ data: payments });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};
