'use strict';
const { faker } = require('@faker-js/faker');
const { UniqueEnforcer } = require('enforce-unique');
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const uniqueEnforcerEmail = new UniqueEnforcer();

    async function createRandomUser(role) {
      const name = faker.person.fullName();
      const [firstName, lastName] = name.toLowerCase().split(' ');
      const username = `${firstName}${faker.word.noun()}`;
      const email = uniqueEnforcerEmail.enforce(() => {
        return faker.internet.email({ firstName, lastName });
      });
      const password = '123';
      const hash = await bcrypt.hash(
        password,
        parseInt(process.env.BCRYPT_ROUNDS) || 10,
      );

      return {
        username,
        email,
        password: hash,
        role: 'seller',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    async function createUser() {
      const password = '1234';

      const hash = await bcrypt.hash(
        password,
        parseInt(process.env.BCRYPT_ROUNDS) || 10,
      );

      return {
        username: '1234',
        email: '1234@mail.ru',
        role: 'seller',
        password: hash,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    const sellers = await Promise.all([
      ...faker.helpers.multiple(createRandomUser, { count: 3 }),
      createUser(),
    ]);

    await queryInterface.bulkInsert('Users', sellers);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  },
};
