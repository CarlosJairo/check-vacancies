import axios from "axios";
import { Vacant } from "../types/vacant";
import { API_URL } from "../config/constants";

export const fetchVacantes = async (): Promise<Vacant[]> => {
  const { data } = await axios.get<Vacant[]>(API_URL);
  return data;
};
