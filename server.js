require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const cors = require('cors');

const token = process.env.TELEGRAM_TOKEN;
const port = process.env.PORT || 3000;

// Initialize bot
const bot = new TelegramBot(token, { polling: true });

// Initialize express app
const app = express();
app.use(cors());
app.use(express.json());

// Basic route for health check
app.get('/', (req, res) => {
    res.send('BBK Butler Server is running');
});

// Bot message handler
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    bot.sendMessage(chatId, 'Received your message');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
