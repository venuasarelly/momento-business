import useMapboxSessionToken from "@/utils/use-mapbox-session-token";
import makeRequest from "../make-request";

export interface ISuggestion {
  mapbox_id: string;
  full_address?: string;
  name: string; // address
  place_formatted: string; // city + country
  context: { place: { name: string } };
}

const suggestAddresses = async (
  q: string,
): Promise<{ data: { suggestions: ISuggestion[] } }> => {
  const sessionToken = await useMapboxSessionToken(true, false);

  return await makeRequest(`/searchbox/v1/suggest`, {
    isMapbox: true,
    fullResponse: true,
    params: {
      q,
      access_token: process.env.EXPO_PUBLIC_MAPBOX_TOKEN2,
      session_token: sessionToken,
      language: "he",
    },
  });
};

export default suggestAddresses;
