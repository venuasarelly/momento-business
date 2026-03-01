import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { ENotificationStatus, INotification, IUser } from "@/shared/types";
import getUser from "@/utils/api/users/get-user";
import { deleteItemAsync } from "expo-secure-store";
import getNotifications from "@/utils/api/notifications/get-notifications";

interface UserState {
  user: IUser | null;
  getUserData: () => Promise<void>;
  resetUser: () => void;
  setUser: (user: IUser) => void;
  notifications?: INotification[];
  unreadNotifications?: INotification[];
  fetchNotifications(): void;
  fetchUnreadNotifications(): void;
}

const initialState = {
  user: null,
};

export const useUserStore = create(
  immer<UserState>((set, get) => ({
    ...initialState,
    getUserData: async () => {
      try {
        const user = await getUser();
        set((state) => {
          state.user = user;
        });
      } catch {
        await deleteItemAsync("x-auth-token");
        throw new Error();
      }
    },
    resetUser: () => {
      set((state) => {
        state.user = null;
      });
    },
    setUser: async (user: IUser) => {
      set((state) => {
        state.user = user;
      });
    },
    fetchNotifications: async () => {
      //TODO - pagination

      const notifications = await getNotifications({ page: 1 });
      set((state) => {
        state.notifications = notifications;
      });
    },
    fetchUnreadNotifications: async () => {
      //TODO - pagination
      const notifications = await getNotifications({
        page: 1,
        status: ENotificationStatus.UNREAD,
      });
      set((state) => {
        state.unreadNotifications = notifications;
      });
    },
  })),
);
