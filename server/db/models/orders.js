'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Orders extends Model {
    static associate({ Users, CustomSocks }) {
      this.hasMany(CustomSocks, {
        foreignKey: 'orderId',
        as: 'customSocks',
      });
      this.belongsTo(Users, {
        foreignKey: 'userId',
        as: 'user',
      });
    }
  }
  Orders.init(
    {
      status: {
        type: DataTypes.ENUM('cart', 'paid'),
        defaultValue: 'cart',
      },
      totalPrice: DataTypes.DECIMAL(10, 2),
      userId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Orders',
    },
  );
  return Orders;
};
