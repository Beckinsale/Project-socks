'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      'Patterns',
      [
        {
          name: 'Нет',
          filename: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Полоски',
          filename: 'stripes.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Точки',
          filename: 'dots.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Зигзаг',
          filename: 'zigzag.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Шахматка',
          filename: 'checkers.png',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Patterns', null, {});
  },
};
