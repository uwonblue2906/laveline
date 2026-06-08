const { Order, User, Service } = require("../models");

module.exports = {
  create: async (req, res) => {
    try {
      const { user_id, service_id, weight, status, total, pickup_date, image } =
        req.body;

      const lastOrder = await Order.findOne({ order: [["id", "DESC"]] });
      let newCode = "DK-001";
      if (lastOrder && lastOrder.code) {
        const lastNumber = parseInt(lastOrder.code.split("-")[1]);
        newCode = `DK-${(lastNumber + 1).toString().padStart(3, "0")}`;
      }

      const order = await Order.create({
        code: newCode,
        user_id: parseInt(user_id),
        service_id: parseInt(service_id),
        weight: parseFloat(weight),
        status: status || "Received",
        total: parseInt(total),
        pickup_date,
        image: image || null,
      });

      res.status(201).json({
        message: "Order created",
        data: order,
      });
    } catch (error) {
      console.error("Error create order:", error);
      res.status(500).json({
        message: "Server Error",
        error: error.message,
      });
    }
  },
  getAll: async (req, res) => {
    try {
      const orders = await Order.findAll({
        include: [
          {
            model: User,
            attributes: ["id", "name", "email"],
          },
          {
            model: Service,
            attributes: ["id", "name", "price"],
          },
        ],
        order: [["createdAt", "DESC"]],
      });

      res.json({
        data: orders,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
  getById: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id, {
        include: [User, Service],
      });

      if (!order) {
        return res.status(404).json({
          message: "Order not found",
        });
      }

      res.json({
        data: order,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
  update: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);

      if (!order) {
        return res.status(404).json({
          message: "Order not found",
        });
      }

      await order.update(req.body);

      res.json({
        message: "Order updated",
        data: order,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
  delete: async (req, res) => {
    try {
      const order = await Order.findByPk(req.params.id);

      if (!order) {
        return res.status(404).json({
          message: "Order not found",
        });
      }

      await order.destroy();

      res.json({
        message: "Order deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
};
