const Chat = require('../models/Chat');
const aiService = require('../utils/aiService');

// Create new chat
exports.createChat = async (req, res) => {
  try {
    const { title } = req.body;
    const chat = new Chat({
      userId: req.user._id,
      title: title || 'New Conversation',
      messages: []
    });

    await chat.save();
    res.status(201).json({ success: true, chat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Send message and get AI response
exports.sendMessage = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { message } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const chat = await Chat.findOne({ _id: chatId, userId: req.user._id });
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    // Add user message
    chat.messages.push({
      role: 'user',
      content: message
    });

    // Prepare messages for AI (including conversation history)
    const aiMessages = aiService.formatMessages(chat.messages);

    // Get AI response
    const aiResponse = await aiService.generateResponse(aiMessages);

    // Add AI response to chat
    chat.messages.push({
      role: 'assistant',
      content: aiResponse
    });

    chat.updatedAt = Date.now();
    await chat.save();

    res.json({
      success: true,
      userMessage: chat.messages[chat.messages.length - 2],
      aiMessage: chat.messages[chat.messages.length - 1]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all chats for user
exports.getChats = async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .select('title createdAt updatedAt messages');

    res.json({ success: true, chats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get specific chat
exports.getChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const chat = await Chat.findOne({ _id: chatId, userId: req.user._id });

    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    res.json({ success: true, chat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete chat
exports.deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;
    const chat = await Chat.findOneAndDelete({ _id: chatId, userId: req.user._id });

    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    res.json({ success: true, message: 'Chat deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};