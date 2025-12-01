'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Users', [
      {
        email: 'user1@mail.com',
        password: 'hashed_pass_1',
        name: 'Alice',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        email: 'user2@mail.com',
        password: 'hashed_pass_2',
        name: 'Bob',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
