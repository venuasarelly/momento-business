import {
  EClientsSortBy,
  EClientsSortDirection,
  IClientsFilters,
} from "./types";

export interface IAvailabilityActionRequest {
  date?: string;
  id?: number;
  start?: number;
  end?: number;
  note?: string;
  _destroy?: boolean;
  edited?: boolean;
}

export interface IContactRequest {
  user_id?: number;
  id?: number;
  birth_day?: string;
  phone?: string;
  name?: string;
  comment?: string;
}

export enum ESessionTypes {
  CURRENT = "current",
  PAST = "past",
  PENDING = "pending",
}

export interface IAppointmentsRequest {
  sessions_type: ESessionTypes;
  user_id?: number;
}

export interface IPatchPromotionsRequest {
  promotion_ids: number[];
  is_used?: boolean;
  expires_at?: number;
}

export interface IPostPromotionsRequest {
  user_ids: number[];
  type_id: number;
  details: string;
  expires_at: number;
}

export interface IFetchClientsRequest extends IClientsFilters {
  sort_by: EClientsSortBy;
  sort_direction: EClientsSortDirection;
}
