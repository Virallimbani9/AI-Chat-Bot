const express = require('express');
const router = express.Router();
const chatController = require('../controller/chatController.js');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

router.post('/', chatController.createChat);
router.get('/', chatController.getChats);
router.get('/:chatId', chatController.getChat);
router.post('/:chatId/message', chatController.sendMessage);
router.delete('/:chatId', chatController.deleteChat);

module.exports = router;