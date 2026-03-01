import { IPostAppointment } from "@/shared/types";
import makeRequest from "../make-request";

const postAppointment = async (body: IPostAppointment) => {
  return await makeRequest("/businesses/appointments", {
    method: "POST",
    body,
  });
};

export default postAppointment;
