import makeRequest from "../make-request";

export interface IReversedAddress {
  properties: { feature_name: string };
  geometry: { coordinates: number[] };
}

const getAddressFromCoordinates = async (
  coordinates: string,
): Promise<{ data: { features: IReversedAddress[] } }> => {
  return await makeRequest(`/v1/reverse/${coordinates}`, {
    isMapbox: true,
    fullResponse: true,
    params: {
      access_token: process.env.EXPO_PUBLIC_MAPBOX_TOKEN2,
      language: "he",
    },
  });
};

export default getAddressFromCoordinates;
