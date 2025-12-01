'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Message extends Model {
    static associate(models) {
         Message.belongsTo(models.Chat, {
        foreignKey: 'chatId'
      });
    }
  }
  Message.init({
    text: DataTypes.TEXT,
    author: DataTypes.STRING,
    chatId: DataTypes.INTEGER
  }, {  
    sequelize,
    modelName: 'Message',
  });
  return Message;
};