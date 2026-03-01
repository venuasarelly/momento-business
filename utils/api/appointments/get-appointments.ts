import { IAppointment } from "@/shared/types";
import { IAppointmentsRequest } from "@/shared/requests";
import makeRequest from "../make-request";

const getAppoitments = async (
  body: IAppointmentsRequest,
): Promise<IAppointment[]> => {
  return await makeRequest("/businesses/appointments", {
    params: { ...body, page: 1 },
  });
};

export default getAppoitments;
