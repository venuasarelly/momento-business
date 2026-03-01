import makeRequest from "../make-request";

const getCode = async (phone: string): Promise<Response> => {
  return await makeRequest("/businesses/auth/get_code", {
    method: "POST",
    body: { phone },
  });
};

export default getCode;
