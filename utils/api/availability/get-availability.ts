import { IAvailability } from "@/shared/types";
import makeRequest from "../make-request";

const getAvailability = async (): Promise<IAvailability[]> => {
  return await makeRequest("/businesses/availability");
};

export default getAvailability;
