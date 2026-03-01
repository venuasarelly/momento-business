import { IMeta } from "@/shared/types";
import makeRequest from "../make-request";

const getMeta = async (): Promise<IMeta> => {
  return await makeRequest("/utils/meta");
};

export default getMeta;
