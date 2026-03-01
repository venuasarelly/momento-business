import { getItemAsync } from "expo-secure-store";
import makeRequest from "../make-request";

export interface IPresignedUrls {
  key: string;
  url: string;
}

const getPresignedUrls = async (keys: string[]): Promise<IPresignedUrls[]> => {
  return await makeRequest(`/utils/businesses/presigned_urls`, {
    method: "POST",
    body: { keys },
    headers: { "x-auth-token": (await getItemAsync("x-auth-token"))! },
  });
};

export default getPresignedUrls;
