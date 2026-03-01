import { getItemAsync, setItemAsync } from "expo-secure-store";
import { HOUR_MILLISECONDS } from "./helpers/date-helpers";

const uuidv4 = () => {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

const useMapboxSessionToken = async (add = false, reset = false) => {
  const token = await getItemAsync("mapbox_session_token");
  const tokenExpires = await getItemAsync("mapbox_session_token_expires");
  const suggestCount = parseInt(
    (await getItemAsync("mapbox_suggest_count")) ?? "0",
  );

  if (add) {
    await setItemAsync("mapbox_suggest_count", (suggestCount + 1).toString());
  } else if (reset) {
    await setItemAsync("mapbox_suggest_count", "0");
  }

  if (
    !!token &&
    tokenExpires &&
    parseInt(tokenExpires) > new Date().getTime() &&
    suggestCount <= 50
  ) {
    console.log("old token");
    return token;
  } else {
    const newToken = uuidv4();
    console.log("new token");
    const expiration = new Date(Date.now() + HOUR_MILLISECONDS).getTime();
    await setItemAsync("mapbox_session_token", newToken);
    await setItemAsync("mapbox_session_token_expires", expiration.toString());
    await setItemAsync("mapbox_suggest_count", "0");
    return newToken;
  }
};

export default useMapboxSessionToken;
