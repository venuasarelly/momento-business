import makeRequest from "../make-request";

const patchNotification = async (id: number): Promise<void> => {
  return await makeRequest(`/businesses/me/notifications/${id}`, {
    method: "PATCH",
    body: { is_read: true },
  });
};

export default patchNotification;
