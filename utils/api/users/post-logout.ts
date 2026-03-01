import { deleteItemAsync } from "expo-secure-store";
import makeRequest from "../make-request";

const postLogout = async (): Promise<void> => {
  await makeRequest("/businesses/me/logout", { method: "POST" });
  return await deleteItemAsync("x-auth-token");
};

export default postLogout;
