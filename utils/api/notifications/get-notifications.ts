import { IGetNotificationsRequest, INotification } from "@/shared/types";
import makeRequest from "../make-request";

const getNotifications = async (
  params: IGetNotificationsRequest,
): Promise<INotification[]> => {
  return await makeRequest("/businesses/me/notifications", { params });
};

export default getNotifications;
