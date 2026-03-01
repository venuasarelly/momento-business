import { EAvailibilityAction } from "@/shared/types";
import { IAvailabilityActionRequest } from "@/shared/requests";
import makeRequest from "../make-request";

const patchAvailability = async (
  action: EAvailibilityAction,
  body: IAvailabilityActionRequest[],
) => {
  return await makeRequest(`/businesses/availability/${action}`, {
    method: "PATCH",
    body,
  });
};

export default patchAvailability;
