import { IEditAppointment } from "@/shared/types";
import makeRequest from "../make-request";

const patchAppointment = async (id: number, body: IEditAppointment) => {
  return await makeRequest(`/businesses/appointments/${id}`, {
    method: "PUT",
    body,
  });
};

export default patchAppointment;
