import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { IServiceFull } from "@/shared/types";
import getServices from "@/utils/api/services/get-services";

export enum ELoginModalType {
  LOGIN_OR_SIGNUP = "login_or_signup",
  PHONE = "phone",
  OTP = "otp",
  DETAILS = "details",
  BUSINESS_DETAILS = "business_details",
  CATEGORY = "category",
  SUBCATEGORY = "subcategory",
  SERVICES = "services",
  AVAILABILITY = "avalibility",
  PAYMENT = "payment",
  IMAGES = "images",
  CALENDAR = "calendar",
  FINISH = "finish",
}

interface LoginState {
  loginModal: ELoginModalType | null;
  setLoginModal(value: ELoginModalType | null): void;
  isSignup: boolean;
  setIsSignup(value: boolean): void;
  fullPhoneNumber: string | null;
  setFullPhoneNumber(value: string | null): void;
  selectedSubcategories: number[];
  setSelectedSubcategories(subcategories: number[]): void;
  services: IServiceFull[] | null;
  setServices(services: IServiceFull[] | null): void;
  fetchServices: () => void;
}

export const useLoginStore = create(
  immer<LoginState>((set) => ({
    loginModal: null,
    setLoginModal: (value: ELoginModalType | null) => {
      set((state) => {
        state.loginModal = value;
      });
    },
    isSignup: false,
    setIsSignup: (value: boolean) => {
      set((state) => {
        state.isSignup = value;
      });
    },
    fullPhoneNumber: null,
    setFullPhoneNumber: (value: string | null) => {
      set((state) => {
        state.fullPhoneNumber = value;
      });
    },
    selectedSubcategories: [],
    setSelectedSubcategories: (subcategories: number[]) => {
      set((state) => {
        state.selectedSubcategories = subcategories;
      });
    },
    services: null,
    setServices: (services: IServiceFull[] | null) => {
      set((state) => {
        state.services = services;
      });
    },
    fetchServices: async () => {
      const services = await getServices();
      set((state) => {
        state.services = services;
      });
    },
  })),
);
