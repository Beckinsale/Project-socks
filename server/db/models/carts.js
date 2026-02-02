'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Carts extends Model {
    static associate({ Users, Products }) {
      this.belongsTo(Users, {
        foreignKey: 'userId',
        as: 'buyer',
      });
      this.belongsToMany(Products, {
        through: 'Cart_Items',
        foreignKey: 'cartId',
        as: 'products',
      });
    }

    toJSON() {
      const attributes = { ...this.get() };
      delete attributes.createdAt;
      delete attributes.updatedAt;
      return attributes;
    }
  }
  Carts.init(
    {
      userId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Carts',
    }
  );
  return Carts;
};
