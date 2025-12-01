'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Messages', [
      {
        text: 'Привет, AI!',
        author: 'user',
        chatId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: 'Здравствуйте! Как я могу помочь?',
        author: 'ai',
        chatId: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: 'AI, подскажи по экзамену',
        author: 'user',
        chatId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        text: 'Конечно, задавай вопрос',
        author: 'ai',
        chatId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Messages', null, {});
  }
};
