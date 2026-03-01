import { IUser } from "@/shared/types";
import makeRequest from "../make-request";

const getUser = async (): Promise<IUser> => {
  return await makeRequest("/businesses/me");
};

export default getUser;
