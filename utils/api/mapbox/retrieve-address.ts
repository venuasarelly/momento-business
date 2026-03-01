import useMapboxSessionToken from "@/utils/use-mapbox-session-token";
import makeRequest from "../make-request";
import { ISuggestion } from "./suggest-addresses";

export interface IRetrivedAddress {
  properties: ISuggestion;
  geometry: { coordinates: number[] };
}

const retrieveAddress = async (
  id: string,
): Promise<{ data: { features: IRetrivedAddress[] } }> => {
  const sessionToken = await useMapboxSessionToken(false, true);

  return await makeRequest(`/searchbox/v1/retrieve/${id}`, {
    isMapbox: true,
    fullResponse: true,
    params: {
      access_token: process.env.EXPO_PUBLIC_MAPBOX_TOKEN2,
      session_token: sessionToken,
      language: "he",
    },
  });
};

export default retrieveAddress;
