'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Favorites extends Model {
    static associate({ CustomSocks, Users }) {
      this.belongsTo(CustomSocks, {
        foreignKey: 'customSockId',
        as: 'customSock',
      });
      this.belongsTo(Users, {
        foreignKey: 'userId',
        as: 'user',
      });
    }
  }
  Favorites.init(
    {
      userId: DataTypes.INTEGER,
      customSockId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Favorites',
      indexes: [
        {
          unique: true,
          fields: ['userId', 'customSockId'],
        },
      ],
    },
  );
  return Favorites;
};
