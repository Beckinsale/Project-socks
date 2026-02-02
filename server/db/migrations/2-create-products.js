'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      title: {
        allowNull: false,
        type: Sequelize.STRING,
      },
      article: {
        type: Sequelize.STRING,
      },

      description: {
        type: Sequelize.TEXT,
      },
      price: {
        allowNull: false,
        validate: {
          min: 0,
        },
        type: Sequelize.DECIMAL(10, 2),
      },
      photo: {
        type: Sequelize.STRING,
      },
      stock: {
        allowNull: false,
        validate: {
          min: 0,
        },
        type: Sequelize.INTEGER,
      },
      sellerId: {
        allowNull: false,
        type: Sequelize.INTEGER,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Products');
  },
};
