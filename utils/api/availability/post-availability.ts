import { IAvailability } from "@/shared/types";
import makeRequest from "../make-request";

const postAvailability = async (
  body: IAvailability[],
): Promise<IAvailability[]> => {
  return await makeRequest("/businesses/availability", {
    method: "POST",
    body,
  });
};

export default postAvailability;
