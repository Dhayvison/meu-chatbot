require('dotenv').config();
const { initWhatsAppBot } = require('./bot/whatsappBot');

console.clear();
console.log('🚀 Iniciando chatbot...\n');

initWhatsAppBot();