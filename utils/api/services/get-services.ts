import { IServiceFull } from "@/shared/types";
import makeRequest from "../make-request";

const getServices = async (): Promise<IServiceFull[]> => {
  return await makeRequest("/businesses/services");
};

export default getServices;
