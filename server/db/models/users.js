'use strict';
const bcrypt = require('bcrypt');

const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Users extends Model {
    static associate({ CustomSocks, Orders, Favorites }) {
      this.hasMany(Orders, {
        foreignKey: 'userId',
        as: 'orders',
      });
      this.hasMany(CustomSocks, {
        foreignKey: 'userId',
        as: 'customSocks',
      });
      this.hasMany(Favorites, {
        foreignKey: 'userId',
        as: 'favorites',
      });
    }

    toJSON() {
      const attributes = { ...this.get() };
      delete attributes.createdAt;
      delete attributes.updatedAt;
      delete attributes.password;
      delete attributes.refToken;
      return attributes;
    }
  }
  Users.init(
    {
      username: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      refToken: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'Users',
      defaultScope: {
        attributes: {
          exclude: ['password', 'refToken', 'createdAt', 'updatedAt'],
        },
      },
      scopes: {
        withPassword: {
          attributes: { exclude: ['refToken', 'createdAt', 'updatedAt'] },
        },
      },
    },
  );

  Users.beforeCreate(async (user) => {
    user.password = await bcrypt.hash(
      user.password,
      parseInt(process.env.BCRYPT_ROUNDS) || 10,
    );
  });

  Users.beforeUpdate(async (user) => {
    if (user.changed('password')) {
      user.password = await bcrypt.hash(
        user.password,
        parseInt(process.env.BCRYPT_ROUNDS) || 10,
      );
    }
  });

  return Users;
};
