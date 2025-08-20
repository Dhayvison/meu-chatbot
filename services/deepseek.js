const axios = require('axios');

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

async function getDeepSeekResponse(prompt) {
try {
  const response = await axios.post(
    DEEPSEEK_API_URL,
    {
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'Você é um atendente simpático e cordial de uma barbearia. Sempre fale em português com um tom profissional.'
        },
        { role: 'user', content: prompt }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return response.data.choices[0].message.content;
} catch (error) {
  console.error('Erro ao consultar DeepSeek:', error.response?.data || error.message);
  return '😕 Tive um problema ao tentar responder. Tente novamente!';
}
}

module.exports = { getDeepSeekResponse };