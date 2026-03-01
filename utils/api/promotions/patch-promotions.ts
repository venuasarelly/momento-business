import { IPatchPromotionsRequest } from "@/shared/requests";
import makeRequest from "../make-request";

const patchPromotions = async (body: IPatchPromotionsRequest) => {
  return await makeRequest("/businesses/promotions", {
    method: "PATCH",
    body,
  });
};

export default patchPromotions;
