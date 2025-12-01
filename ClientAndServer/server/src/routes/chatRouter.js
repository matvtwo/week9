const express = require('express');
const { Chat, Message } = require('../../db/models');

const chatRouter = express.Router();

// Получить список чатов пользователя
chatRouter.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  const chats = await Chat.findAll({
    where: { userId },
    include: [Message]
  });
  res.json(chats);
});

// Создать новый чат
chatRouter.post('/', async (req, res) => {
  const { title, userId } = req.body;
  const chat = await Chat.create({ title, userId });
  res.json(chat);
});

// Добавить сообщение в чат
chatRouter.post('/:chatId/message', async (req, res) => {
  const { chatId } = req.params;
  const { text, author } = req.body;
  const message = await Message.create({ text, author, chatId });
  res.json(message);
});

module.exports = chatRouter;
