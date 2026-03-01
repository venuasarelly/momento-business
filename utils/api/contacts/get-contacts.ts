import { IFetchClientsRequest } from "@/shared/requests";
import makeRequest from "../make-request";
import { IContact } from "@/shared/models";
import {
  EClientFilterKey,
  EClientFilterScope,
  EClientsSortBy,
  EClientsSortDirection,
} from "@/shared/types";

const defaultParams: IFetchClientsRequest = {
  [EClientFilterKey.SCOPE]: EClientFilterScope.ALL,
  sort_by: EClientsSortBy.NAME,
  sort_direction: EClientsSortDirection.ASC,
};

const getContacts = async (
  params?: IFetchClientsRequest,
): Promise<IContact[]> => {
  return await makeRequest("/businesses/contacts", {
    params: params ?? defaultParams,
  });
};

export default getContacts;
