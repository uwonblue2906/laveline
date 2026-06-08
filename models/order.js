"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Order.belongsTo(models.User, {
        foreignKey: "user_id",
      });
      Order.belongsTo(models.Service, {
        foreignKey: "service_id",
      });
    }
  }
  Order.init(
    {
      code: DataTypes.STRING,
      user_id: DataTypes.STRING,
      service_id: DataTypes.STRING,
      weight: DataTypes.FLOAT,
      status: {
        type: DataTypes.ENUM,
        values: ["Received", "Processing", "Ready Pickup", "Completed"],
        defaultValue: "Received",
      },
      total: DataTypes.INTEGER,
      pickup_date: DataTypes.DATE,
      image: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Order",
    },
  );
  return Order;
};
