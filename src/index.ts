import "dotenv/config";
import express from "express";
import { client } from "./services/whatsapp";
import { runMonitor } from "./jobs/monitor.job";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("🚀 WhatsApp Alert API running");
});

setInterval(
  () => {
    console.log("⏱️ Ejecutando verificación...");
    runMonitor();
  },
  2 * 60 * 1000,
);

client.initialize();

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
