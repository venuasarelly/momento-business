import { IContactRequest } from "@/shared/requests";
import makeRequest from "../make-request";
import { IContact } from "@/shared/models";

const updateContact = async (body: IContactRequest[]): Promise<IContact[]> => {
  return await makeRequest("/businesses/contacts", { method: "POST", body });
};

export default updateContact;
