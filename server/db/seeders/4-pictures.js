'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'Pictures',
      [
        {
          name: 'Нет',
          filename: 'none.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Звезда',
          filename: 'star.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Сердце',
          filename: 'heart.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Молния',
          filename: 'lightning.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Пицца',
          filename: 'pizza.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Смайл',
          filename: 'smile.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Pictures', null, {});
  },
};
