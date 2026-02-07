'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Colors', [
      {
        name: 'Белый',
        code: '#FFFFFF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Черный',
        code: '#000000',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Красно-оранжевый',
        code: '#FF5733',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Салатовый',
        code: '#33FF57',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Ярко-синий',
        code: '#3357FF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Фуксия',
        code: '#F333FF',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Бирюзовый',
        code: '#33FFF3',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Лимонный',
        code: '#F3FF33',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Серый',
        code: '#808080',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Бордовый',
        code: '#800000',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Оливковый',
        code: '#808000',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Зеленый',
        code: '#008000',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Фиолетовый',
        code: '#800080',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Морская волна',
        code: '#008080',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'Тёмно-синий',
        code: '#000080',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Colors', null, {});
  },
};
