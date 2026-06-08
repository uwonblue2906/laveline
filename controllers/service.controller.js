const { Service } = require("../models");

module.exports = {
  create: async (req, res) => {
    try {
      const { name, price, status } = req.body;

      if (isNaN(price)) {
        return res.status(400).json({ message: "Price must be a number" });
      }

      const service = await Service.create({
        name,
        price: parseInt(price),
        status,
      });

      res.status(201).json({
        message: "Service created",
        data: service,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },

  getAll: async (req, res) => {
    try {
      const services = await Service.findAll();

      res.json({
        data: services,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
  getById: async (req, res) => {
    try {
      const service = await Service.findByPk(req.params.id);

      if (!service) {
        return res.status(404).json({
          message: "Service not found",
        });
      }

      res.json({
        data: service,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },

  update: async (req, res) => {
    try {
      const service = await Service.findByPk(req.params.id);

      if (!service) {
        return res.status(404).json({
          message: "Service not found",
        });
      }

      await service.update(req.body);

      res.json({
        message: "Service updated",
        data: service,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },

  delete: async (req, res) => {
    try {
      const service = await Service.findByPk(req.params.id);

      if (!service) {
        return res.status(404).json({
          message: "Service not found",
        });
      }

      await service.destroy();

      res.json({
        message: "Service deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
};
