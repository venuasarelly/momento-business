import { ISchedule } from "@/shared/types";
import makeRequest from "../make-request";

const getSchedule = async (
  start_time: number,
  end_time: number,
): Promise<ISchedule[]> => {
  return await makeRequest(
    `/businesses/me/schedule?start_time=${start_time}&end_time=${end_time}`,
  );
};

export default getSchedule;
