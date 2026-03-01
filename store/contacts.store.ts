import { IContact } from "@/shared/models";
import {
  EClientFilterKey,
  EClientFilterScope,
  EClientsSortBy,
  EClientsSortDirection,
  IClientsFilters,
  IServiceFull,
} from "@/shared/types";
import getContacts from "@/utils/api/contacts/get-contacts";
import getServices from "@/utils/api/services/get-services";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface ContactsState {
  contacts: IContact[];
  fetchContacts(): Promise<void>;
  filters: IClientsFilters;
  setFilter: (key: EClientFilterKey, value: any) => void;
  setFilters: (newFilters: Partial<IClientsFilters>) => Promise<void>;
  sort_by: EClientsSortBy;
  setSortBy: (sortBy: EClientsSortBy) => void;
  sort_direction: EClientsSortDirection;
  setSortDirection: (sortDirection: EClientsSortDirection) => void;
  services?: IServiceFull[];
  fetchServices(): Promise<void>;
}

const initialState = {
  contacts: [],
  filters: {
    [EClientFilterKey.SCOPE]: EClientFilterScope.ALL,
  },
  sort_by: EClientsSortBy.NAME,
  sort_direction: EClientsSortDirection.ASC,
};

export const useContactsStore = create(
  immer<ContactsState>((set, get) => ({
    ...initialState,
    fetchContacts: async () => {
      const { filters, sort_by, sort_direction } = get();

      const contacts = await getContacts({
        ...filters,
        sort_by,
        sort_direction,
      });

      set((state) => {
        state.contacts = contacts;
      });
    },
    fetchServices: async () => {
      const services = await getServices();

      set((state) => {
        state.services = services;
      });
    },
    setSortBy: (sortBy) => {
      set((state) => {
        state.sort_by = sortBy;
      });

      const { fetchContacts } = get();
      fetchContacts();
    },
    setSortDirection: (sortDirection) => {
      set((state) => {
        state.sort_direction = sortDirection;
      });

      const { fetchContacts } = get();
      fetchContacts();
    },
    setFilter: (key, value) => {
      const { fetchContacts } = get();
      set((state) => ({
        filters: {
          ...state.filters,
          [key]: value,
        },
      }));

      fetchContacts();
    },
    setFilters: async (newFilters) => {
      const { fetchContacts } = get();

      set((state) => {
        state.filters = { ...state.filters, ...newFilters };
      });

      await fetchContacts();
    },
  })),
);
