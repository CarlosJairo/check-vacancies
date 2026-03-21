import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import { MESSAGES } from "../config/constants";

export const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

client.on("qr", (qr: string) => {
  console.log("Escanea el QR:");
  console.log(`https://api.qrserver.com/v1/create-qr-code/?data=${qr}`);
});

client.on("ready", () => {
  console.log("✅ WhatsApp listo");
});

export const sendMessage = async (message: string) => {
  const number = process.env.WHATSAPP_NUMBER;

  if (!number) {
    throw new Error(MESSAGES.NO_WHATSAPP_NUMBER);
  }

  const chatId = `${number}@c.us`;

  await client.sendMessage(chatId, message);
};
