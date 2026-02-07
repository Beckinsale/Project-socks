'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Pictures extends Model {
    static associate({ CustomSocks }) {
      this.hasMany(CustomSocks, {
        foreignKey: 'pictureId',
        as: 'customSocks',
      });
    }
  }
  Pictures.init(
    {
      name: DataTypes.STRING,
      filename: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Pictures',
    },
  );
  return Pictures;
};
