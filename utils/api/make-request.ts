import buildUrl from "./build-url";
import { getItemAsync } from "expo-secure-store";

interface RequestConfig extends RequestInit {
  body?: any;
  params?: Record<string, any>;
  fullResponse?: boolean;
  isMapbox?: boolean;
}

const makeRequest = async <T>(
  route: string,
  config?: RequestConfig,
): Promise<any> => {
  const { headers, body, params, isMapbox } = config ?? {};

  const url = buildUrl(route, params, isMapbox);
  console.log(url,"url of")

  // Automatically add auth token to all requests (unless it's a Mapbox request or already provided)
  let authToken: string | null = null;
  if (!isMapbox) {
    try {
      authToken = await getItemAsync("x-auth-token");
      if (__DEV__) {
        if (authToken) {
          console.log("🔍 Token retrieved from storage:", authToken.substring(0, 20) + "...");
        } else {
          console.log("⚠️ Token is null/empty in storage");
        }
      }
    } catch (e) {
      if (__DEV__) {
        console.log("❌ Error retrieving token from storage:", e);
      }
      // Token not available, continue without it
    }
  }

  // Build headers object - ensure token is included
  const requestHeaders: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Add token if available and not already in provided headers
  const hasTokenInHeaders = headers?.["x-auth-token"] || headers?.["X-Auth-Token"];
  if (authToken && !hasTokenInHeaders) {
    requestHeaders["x-auth-token"] = authToken;
  }

  // Merge with any provided headers (provided headers take precedence)
  Object.assign(requestHeaders, headers);

  const options: RequestInit = {
    ...config,
    headers: requestHeaders,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  };

  // Log request details
  if (__DEV__) {
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📤 REQUEST:", options.method || "GET", url);
    
    // Log the token being sent
    const tokenInHeaders = requestHeaders["x-auth-token"] || requestHeaders["X-Auth-Token"];
    if (tokenInHeaders) {
      console.log("🔑 AUTH TOKEN (truncated):", tokenInHeaders.substring(0, 20) + "..." + tokenInHeaders.substring(tokenInHeaders.length - 10));
      console.log("🔑 AUTH TOKEN (full):", tokenInHeaders);
    } else {
      console.log("⚠️ NO AUTH TOKEN in request headers");
    }
    
    if (body) {
      console.log("📦 REQUEST BODY:", JSON.stringify(body, null, 2));
    }
    if (params) {
      console.log("🔍 REQUEST PARAMS:", params);
    }
    console.log("📋 REQUEST HEADERS:", JSON.stringify(requestHeaders, null, 2));
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  }

  try {
    console.log(url,options,"calling api urlsssss")
    const response: Response = await fetch(url, options);
       console.log(response,"response in make request")
    // Log response status
    if (__DEV__) {
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📥 RESPONSE:", response.status, response.statusText, url);
    }

    if (!response.ok) {
      const error = await response.json();
      if (__DEV__) {
        console.log("❌ ERROR RESPONSE:", JSON.stringify(error, null, 2));
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      }
      throw new Error(error.message);
    }
    if (response.status === 204) {
      if (__DEV__) {
        console.log("✅ RESPONSE: 204 No Content");
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      }
      return null;
    }
    const text = await response.text();
    
    if (__DEV__) {
      console.log("📄 RAW RESPONSE TEXT:");
      console.log(text);
    }
    
    let res;
    try {
      res = JSON.parse(text);
    } catch (parseError) {
      if (__DEV__) {
        console.log("❌ JSON PARSE ERROR:", parseError);
        console.log("📄 Failed to parse response text:", text);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      }
      throw parseError;
    }
    
    // Convert Headers to plain object for easier access in React Native
    const headersObj: Record<string, string> = {};
    try {
      // Convert Headers object to plain object
      const headerEntries = Array.from(response.headers.entries());
      headerEntries.forEach(([key, value]) => {
        headersObj[key.toLowerCase()] = value; // Normalize to lowercase for easier access
      });
    } catch (e) {
      // Fallback: try to get token header directly
      const token = response.headers.get("x-auth-token") || response.headers.get("X-Auth-Token");
      if (token) headersObj["x-auth-token"] = token;
      if (__DEV__) {
        console.log("⚠️ Error converting headers:", e);
      }
    }
    
    if (__DEV__) {
      console.log("✅ PARSED JSON RESPONSE:");
      console.log(JSON.stringify(res, null, 2));
      console.log("📋 RESPONSE HEADERS:", JSON.stringify(headersObj, null, 2));
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }
    
    return config?.fullResponse
      ? { data: res, headers: headersObj }
      : res.data;
  } catch (error) {
    if (__DEV__) {
      console.log("❌ REQUEST ERROR:", error);
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }
    throw error;
  }
};
export default makeRequest;
