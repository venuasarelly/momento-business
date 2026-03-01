import { IServiceFull, IServiceRequest } from "@/shared/types";
import makeRequest from "../make-request";

const postServices = async (
  body: IServiceRequest[],
): Promise<IServiceFull[]> => {
  return await makeRequest("/businesses/services", { method: "POST", body });
};

export default postServices;
