'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CustomSocks extends Model {
    static associate({ Orders, Colors, Patterns, Pictures, Users, Favorites }) {
      this.hasMany(Favorites, {
        foreignKey: 'customSockId',
        as: 'favorites',
        onDelete: 'CASCADE',
      });
      this.belongsTo(Orders, {
        foreignKey: 'orderId',
        as: 'order',
      });
      this.belongsTo(Colors, {
        foreignKey: 'colorId',
        as: 'color',
      });
      this.belongsTo(Patterns, {
        foreignKey: 'patternId',
        as: 'pattern',
      });
      this.belongsTo(Pictures, {
        foreignKey: 'pictureId',
        as: 'picture',
      });
      this.belongsTo(Users, {
        foreignKey: 'userId',
        as: 'users',
      });
    }
  }
  CustomSocks.init(
    {
      name: DataTypes.STRING,
      price: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
      colorId: DataTypes.INTEGER,
      patternId: DataTypes.INTEGER,
      pictureId: DataTypes.INTEGER,
      orderId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'CustomSocks',
    },
  );
  return CustomSocks;
};
