'use strict';
const { faker } = require('@faker-js/faker');
const { UniqueEnforcer } = require('enforce-unique');
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    const uniqueEnforcerEmail = new UniqueEnforcer();

    async function createRandomUser() {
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
        role: 'buyer',
        password: hash,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    async function createUser() {
      const password = '123';

      const hash = await bcrypt.hash(
        password,
        parseInt(process.env.BCRYPT_ROUNDS) || 10,
      );

      return {
        username: '123',
        email: '123@mail.ru',
        role: 'buyer',
        password: hash,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }

    const buyers = await Promise.all([
      ...faker.helpers.multiple(createRandomUser, { count: 3 }),
      createUser(),
    ]);

    await queryInterface.bulkInsert('Users', buyers);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  },
};
