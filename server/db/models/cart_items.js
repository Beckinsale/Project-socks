'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Cart_Items extends Model {
    static associate(models) {
      // define association here
    }

    toJSON() {
      const attributes = { ...this.get() };
      delete attributes.createdAt;
      delete attributes.updatedAt;
      return attributes;
    }
  }
  Cart_Items.init(
    {
      cartId: DataTypes.INTEGER,
      productId: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Cart_Items',
    }
  );
  return Cart_Items;
};
