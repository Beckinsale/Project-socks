'use strict';
const { faker } = require('@faker-js/faker');
const { UniqueEnforcer } = require('enforce-unique');
const { Users } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const products = [];
    const uniqueEnforcerProductName = new UniqueEnforcer();

    const sellerIds = await Users.findAll({
      where: {
        role: 'seller',
      },
      attributes: ['id'],
      raw: true,
    });

    function createRandomProduct() {
      const title = uniqueEnforcerProductName.enforce(() => {
        return faker.commerce.productName();
      });
      const article = faker.string.uuid();
      const description = faker.commerce.productDescription();
      const price = faker.commerce.price({
        min: 0,
        max: 10000,
        dec: 2,
      });
      const stock = Math.floor(Math.random() * 500);
      const photo = faker.image.urlPicsumPhotos();
      const sellerId =
        sellerIds[Math.floor(Math.random() * sellerIds.length)].id;

      return {
        title,
        article,
        description,
        price,
        stock,
        photo,
        sellerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    const createdProducts = Array.from({ length: 10 }, () =>
      createRandomProduct(),
    );
    products.push(...createdProducts);

    await queryInterface.bulkInsert('Products', products);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Products', null, {});
  },
};
