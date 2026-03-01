import { IPostPromotionsRequest } from "@/shared/requests";
import makeRequest from "../make-request";

const postPromotions = async (body: IPostPromotionsRequest) => {
  return await makeRequest("/businesses/promotions", {
    method: "POST",
    body,
  });
};

export default postPromotions;
