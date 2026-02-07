'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Patterns extends Model {
    static associate({ CustomSocks }) {
      this.hasMany(CustomSocks, {
        foreignKey: 'patternId',
        as: 'customSocks',
      });
    }
  }
  Patterns.init(
    {
      name: DataTypes.STRING,
      filename: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Patterns',
    },
  );
  return Patterns;
};
