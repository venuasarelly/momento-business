import { IUser, IUserRequest } from "@/shared/types";
import makeRequest from "../make-request";

const patchUser = async (body: IUserRequest): Promise<IUser> => {
  return await makeRequest("/businesses/me", { method: "PATCH", body });
};

export default patchUser;
