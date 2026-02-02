'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Products extends Model {
    static associate({ Users, Carts }) {
      this.belongsTo(Users, {
        foreignKey: 'sellerId',
        as: 'seller',
      });
      this.belongsToMany(Carts, {
        through: 'Cart_Items',
        foreignKey: 'productId',
        as: 'carts',
      });
    }
  }
  Products.init(
    {
      title: DataTypes.STRING,
      article: DataTypes.STRING,
      description: DataTypes.TEXT,
      price: DataTypes.DECIMAL(10, 2),
      stock: DataTypes.INTEGER,
      photo: DataTypes.STRING,
      sellerId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Products',
    },
  );
  return Products;
};
