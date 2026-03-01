import makeRequest from "../make-request";
const validateCode = async (phone: string, code: string) => {
  try {
    const response = await makeRequest("/businesses/auth/verify", {
      method: "POST",
      body: { phone, code },
      fullResponse: true,
    });

    console.log("✅ validateCode RESPONSE:", response);
    console.log("📦 Response data:", response?.data);
    console.log("📋 Response headers:", response?.headers);

    return response;
  } catch (error: any) {
    console.log("❌ validateCode ERROR:", error);
    throw error;
  }
};

export default validateCode;