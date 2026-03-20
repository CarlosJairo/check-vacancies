import { Vacant } from "../types/vacant";

export const hasChanged = (oldData: Vacant[], newData: Vacant[]): boolean => {
  return JSON.stringify(oldData) !== JSON.stringify(newData);
};
