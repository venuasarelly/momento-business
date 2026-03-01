import { IStatistics } from "@/shared/models";
import makeRequest from "../make-request";

interface IStatisticsRequestBody {
  month?: number;
  year?: number;
}

const getStatistics = async (
  body: IStatisticsRequestBody,
): Promise<IStatistics> => {
  return await makeRequest("/businesses/manager/statistics", {
    params: { ...body },
  });
};

export default getStatistics;
