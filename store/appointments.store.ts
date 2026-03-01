import moment from "moment";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { ISchedule } from "@/shared/types";
import getSchedule from "@/utils/api/business/get-schedule";

interface AppointmentsState {
  selectedDate: Date;
  setSelectedDate(date: Date): void;
  schedule?: ISchedule;
  fetchSchedule(): Promise<void>;
}

const initialState = {
  selectedDate: new Date(),
};

export const useAppointmentsStore = create(
  immer<AppointmentsState>((set, get) => ({
    ...initialState,
    fetchSchedule: async (): Promise<void> => {
      const { selectedDate } = get();

      const startTime = moment(selectedDate).startOf("day");
      const endTime = moment(selectedDate).endOf("day");

      const schedule = await getSchedule(startTime.unix(), endTime.unix());

      set((state) => {
        state.schedule = schedule?.[0];
      });
    },
    setSelectedDate: (date: Date) => {
      set((state) => {
        state.selectedDate = date;
      });
    },
  })),
);
