import { IMeta } from "@/shared/types";
import getMeta from "@/utils/api/meta/get-meta";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface MetaState extends IMeta {
  fetchMeta(): void;
}

const initialState = {
  categories: [],
  promotion_types: [],
  settings: [],
};

export const useMetaStore = create(
  immer<MetaState>((set, get) => ({
    ...initialState,
    fetchMeta: async () => {
      getMeta().then(set);
    },
  })),
);
