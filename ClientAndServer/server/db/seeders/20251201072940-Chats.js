'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Chats', [
      {
        title: 'Chat with AI – Alice',
        userId: 1, // принадлежит первому пользователю
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Chat with AI – Bob',
        userId: 2, // второму
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Chats', null, {});
  }
};
