
const express = require('express');
const morgan = require('morgan');

const app = express();
const authRouter = require('./routes/authRouter');
const chatRouter = require('./routes/chatRouter');

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api/auth', authRouter);
app.use('/api/chat', chatRouter);
app.use('api/all',)
module.exports = app;