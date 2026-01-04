const Groq = require('groq-sdk');
const dotenv = require('dotenv');
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

class AIService {
  async generateResponse(messages, model = 'llama-3.3-70b-versatile') {
    try {
      // Prepare messages with system message
      const formattedMessages = [
        {
          role: 'system',
          content: 'You are a helpful AI assistant. Provide clear, concise, and accurate responses.'
        },
        ...messages
      ];

      const completion = await groq.chat.completions.create({
        messages: formattedMessages,
        model: model,
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 1,
        stream: false
      });

      return completion.choices[0]?.message?.content || 'No response generated';
    } catch (error) {
      console.error('AI Service Error:', error);
      throw new Error('Failed to generate AI response');
    }
  }

  // Format conversation history for AI
  formatMessages(chatHistory) {
    return chatHistory.map(msg => {
      // Ensure role is exactly 'user' or 'assistant'
      const role = msg.role === 'user' ? 'user' : 'assistant';
      return {
        role: role,
        content: msg.content
      };
    });
  }
}

module.exports = new AIService();