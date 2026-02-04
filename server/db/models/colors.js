'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Colors extends Model {
    static associate({ CustomSocks }) {
      this.hasMany(CustomSocks, {
        foreignKey: 'colorId',
        as: 'customSocks',
      });
    }
  }
  Colors.init(
    {
      name: DataTypes.STRING,
      code: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Colors',
    },
  );
  return Colors;
};
