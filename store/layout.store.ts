import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface LayoutState {
  showNavBar: boolean;
  setShowNavBar: (showNavBar: boolean) => void;
  showPendingAppointments: boolean;
  setShowPendingAppointments: (showPendingAppointments: boolean) => void;
}

const initialState = {
  showNavBar: true,
  showPendingAppointments: true,
};

export const useLayoutStore = create(
  immer<LayoutState>((set) => ({
    ...initialState,
    setShowNavBar: (showNavBar: boolean) => {
      set((state) => {
        state.showNavBar = showNavBar;
      });
    },
    setShowPendingAppointments: (showPendingAppointments: boolean) => {
      set((state) => {
        state.showPendingAppointments = showPendingAppointments;
      });
    },
  })),
);
