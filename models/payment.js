"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    static associate(models) {
      Payment.belongsTo(models.Order, {
        foreignKey: "order_id",
      });
    }
  }
  Payment.init(
    {
      order_id: DataTypes.BIGINT,
      method: DataTypes.ENUM("cash", "transfer", "qris"),
    },
    {
      sequelize,
      modelName: "Payment",
    },
  );
  return Payment;
};
