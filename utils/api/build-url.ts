const buildUrl = (
  route: string,
  params?: Record<string, string | string[] | undefined>,
  isMapbox?: boolean,
) => {
  const baseUrl = isMapbox
    ? process.env.EXPO_PUBLIC_MAPBOX_API_URL!
    : process.env.EXPO_PUBLIC_API_URL!;
  const url = new URL(`${baseUrl}${route}`);
console.log(baseUrl,"base url of iphone")
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((value) => url.searchParams.append(key, String(value)));
      } else if (value !== undefined && value !== "") {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url;
};

export default buildUrl;
