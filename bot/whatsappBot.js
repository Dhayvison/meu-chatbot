const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { getDeepSeekResponse } = require('../services/deepseek');

function initWhatsAppBot() {
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true }
});

client.on('qr', (qr) => {
  console.log('📱 Escaneie o QR Code com seu WhatsApp:');
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('✅ Bot conectado e pronto para uso!');
});

client.on('message', async (msg) => {
  if (msg.fromMe || !msg.body) return;

  if (msg.body.startsWith('!barbeiro')) {
    const pergunta = msg.body.replace('!barbeiro', '').trim();
    const resposta = await getDeepSeekResponse(pergunta);
    await msg.reply(resposta);
  }
});

client.initialize();
}

module.exports = { initWhatsAppBot };