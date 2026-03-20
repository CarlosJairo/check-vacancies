import { MESSAGES } from "../config/constants";
import { fetchVacantes } from "../services/api.service";
import { sendMessage } from "../services/whatsapp";
import { Vacant } from "../types/vacant";
import { formatMessage } from "../utils/formatter";
import { hasChanged } from "../utils/hasChanged";

let lastValue: Vacant[] = [];

export const runMonitor = async () => {
  try {
    console.log("🔎 Consultando API...");
    const data = await fetchVacantes();

    const mensaje = formatMessage(data);
    console.log("📊 Estado actual:\n", mensaje);

    if (lastValue.length > 0 && hasChanged(lastValue, data)) {
      console.log(MESSAGES.CHANGE_DETECTED);

      await sendMessage(MESSAGES.ALERT_TITLE + mensaje);
    }

    lastValue = JSON.parse(JSON.stringify(data));
  } catch (error) {
    console.error("❌ Error en monitor:", error);
  }
};
