import { IAvailabilityDay } from "@/shared/types";
import makeRequest from "../make-request";

const getAvailabilityDay = async (date: string): Promise<IAvailabilityDay> => {
  return await makeRequest("/businesses/availability/day_changes", {
    params: { date },
  });
};

export default getAvailabilityDay;
