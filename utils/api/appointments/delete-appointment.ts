import makeRequest from "../make-request";
import { getItemAsync } from "expo-secure-store";

const deleteAppointment = async (id: number, cancellation_reason?: string) => {
  return await makeRequest(`/businesses/appointments/${id}`, {
    method: "DELETE",
    headers: { "x-auth-token": (await getItemAsync("x-auth-token"))! },
    body: {
      cancellation_reason: cancellation_reason || "",
    },
  });
};

export default deleteAppointment;
