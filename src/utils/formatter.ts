import { MESSAGES } from "../config/constants";
import { Vacant } from "../types/vacant";

export const formatMessage = (data: Vacant[]): string => {
  if (!data || data.length === 0) {
    return MESSAGES.NO_VACANTS;
  }

  return data
    .map((item) => `📌 ${item.ARD_NOMBRE} - Vacantes: ${item.NUMVACANTES}`)
    .join("\n");
};
