import { ItemType } from "react-native-wheel-picker-expo/lib/typescript/types";
import { IContact } from "./models";

export enum EGender {
  MALE = "male",
  FEMALE = "female",
  OTHER = "other",
}

export interface IItem {
  id: number;
  name: string;
}

export interface IImage {
  url: string;
  key: string;
}

export interface IItemWithImage extends IItem {
  image: IImage;
}

export interface IAddress {
  latitude: string;
  longitude: string;
  address: string;
}

export interface IUserRequest {
  user_name?: string;
  birth_date?: string;
  gender?: EGender;
  email?: string;
  name?: string;
  display_phone?: string;
  address?: IAddress;
  description?: string;
  category_id?: number;
  payment_methods?: EPaymentMethod[];
  instagram_link?: string;
  tiktok_link?: string;
  profile?: string;
  attachments?: string[];
}

export interface IPromotionType extends IItem {
  description: string;
  thumbnail: string;
}

export interface IPromotion {
  id: number;
  type: IPromotionType;
  details: string;
  expires_at: Date;
}

export interface IUser extends IItem {
  user_name: string;
  profile?: IImage;
  phone: string;
  display_phone: string;
  email: string;
  birth_date: string;
  gender: EGender;
  favorites: number[];
  address: IAddress;
  favorites_categories: number[];
  rate: number;
  notes?: string;
  description: string;
  instagram_link?: string;
  tiktok_link?: string;
  facebook_link?: string;
  images: IImage[];
  payment_methods: EPaymentMethod[];
  services_group_by_categories: IServicesGroup[];
  availability: IAvailability[];
  category: IItemWithImage;
  attachments: IImage[];
  promotions: IPromotion[];
}

export interface IServicesGroup {
  categoryName: string;
  categoryId: number;
  parentCategory: IItem;
  services: IService[];
}

export interface IService extends IItem {
  price: number;
  time: number;
  duration: number;
  description: string;
}

export interface IServiceFull extends IService {
  message?: string;
  sort_index?: number | null;
  category: IItem & { parent: IItem };
  requires_intro_call: boolean;
}

export interface IAvailabilityTime {
  id?: number;
  start: string;
  end: string;
  note?: string;
  _destroy?: boolean;
  edited?: boolean;
}

export interface IAvailability {
  day: string;
  time: IAvailabilityTime[];
}

export interface ICategory extends IItem {
  id: number;
  sub_categories?: ICategory[];
  image?: IImage;
}

export enum EPaymentMethod {
  BIT = "bit",
  PAYBOX = "paybox",
  CREDIT = "credit",
  BANK = "bank",
  CASH = "cash",
}

export enum ESettingsItemKey {
  PRIVACY_POLICY = "privacy_policy",
  TERMS_OF_USE = "terms_of_use",
  PARTNERS_AGREEMENT = "partners_agreement",
  PRIVACY_POLICY_ADDENDUM = "privacy_policy_addendum",
}

interface ISettingsItem {
  id: number;
  key: ESettingsItemKey;
  value: string;
}

export interface IMeta {
  categories: ICategory[];
  promotion_types: IPromotionType[];
  settings: ISettingsItem[];
}

export interface IServiceRequest {
  id?: number;
  name?: string;
  price?: number;
  time?: number;
  category_id?: number;
  message?: string;
  _destroy?: boolean;
  requires_intro_call: boolean;
}

export enum EEventStatus {
  VACANT = "vacant",
  BREAK = "break",
  BOOKED = "booked",
  DISABLE = "disable",
}

export enum EAppointmentStatus {
  COMPLETED = "completed",
  CONFIRMED = "confirmed",
  PENDING = "pending",
  CANCELLED = "cancelled",
}

export interface IClient extends IItem {
  phone: string;
  profile?: IImage;
  note?: string;
}

export interface IAppointment extends IItem {
  contact: IContact;
  status: EAppointmentStatus;
  service: IService;
  note?: string;
  start_time: string;
  end_time: string;
  is_seen?: boolean;
}

export interface ITimeSlot {
  id: string;
  start_time: string;
  end_time: string;
  status: EEventStatus;
  break_note?: string | null;
  appointment?: IAppointment | null;
  break_id?: number;
}

export interface ISchedule {
  id: number;
  day: number;
  month: number;
  slots: ITimeSlot[];
}

export interface IAppointmentRequest {
  selectedDate: Date;
  selectedUser?: IContact;
  selectedService?: IService;
  selectedStartHour?: ItemType;
  endTime?: string;
  note?: string;
}

export interface IPostAppointment {
  contact_id: number;
  service_id: number;
  slot_id: string;
  note?: string;
}

export enum EEditAppointmentStatus {
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}
export interface IEditAppointment {
  contact_id?: number;
  service_id?: number;
  slot_id?: string;
  note?: string;
  is_seen?: boolean;
  status?: EEditAppointmentStatus;
}

export enum EAvailibilityAction {
  DISABLE_DAY = "disable_day",
  DISABLE_SLOT = "disable_slot",
  ADD_SLOT = "add_slot",
  EDIT_SLOT = "edit_slot",
  DISABLE_BREAK = "disable_break",
  ADD_BREAK = "add_break",
  EDIT_BREAK = "edit_break",
}

export interface IAvailabilityDay {
  availability: IAvailabilityTime[];
  break: IAvailabilityTime[];
}

export enum ESettingsDrawerContentType {
  SETTINGS_MENU = "settings_menu",
  LOGOUT = "logout",
  DELETE_ACCOUNT_VALIDATION = "delete-account-validation",
  DELETE_ACCOUNT = "delete-account",
}

export enum EMenuActionType {
  MARK_AS_USED = "mark-as-used",
  UPDATE_EXPIRATION = "update-expiration",
}

export enum EClientFilterScope {
  ALL = "all",
  APPOINTMENT = "appointment",
  BIRTHDAY = "birthday",
}

export enum EClientInactivityInterval {
  ONE_MONTH = "1m",
  TWO_MONTHS = "2m",
  THREE_MONTHS = "3m",
  SIX_PLUS_MONTHS = "6m+",
}

export enum EClientFilterKey {
  SCOPE = "scope",
  Q = "q",
  SERVICE_IDS = "service_ids",
  INACTIVITY_INTERVAL = "inactivity_interval",
  ONE_TIME_ONLY = "one_time_only",
  WITH_ACTIVE_PROMOTION = "with_active_promotion",
}

const {
  SCOPE,
  Q,
  SERVICE_IDS,
  INACTIVITY_INTERVAL,
  ONE_TIME_ONLY,
  WITH_ACTIVE_PROMOTION,
} = EClientFilterKey;

export interface IClientsFilters {
  [SCOPE]: EClientFilterScope;
  [Q]?: string;
  [SERVICE_IDS]?: number[];
  [INACTIVITY_INTERVAL]?: EClientInactivityInterval;
  [ONE_TIME_ONLY]?: boolean;
  [WITH_ACTIVE_PROMOTION]?: boolean;
}

export enum EClientsSortBy {
  NAME = "name",
  NEX_APPOINTMENT = "next_appointment_at",
}

export enum EClientsSortDirection {
  ASC = "ASC",
  DESC = "DESC",
}

export enum ENotificationAction {
  OPEN_APP = "OpenApp",
  SHOW_CALENDAR = "ShowCalendar",
  SHOW_STATISTICS = "ShowStatistics",
  SHOW_CLIENTS = "ShowClients",
  SHOW_PENDING_APPOINTMENTS = "ShowPendingAppointments",
}

export interface INotificationType extends IItem {
  action: ENotificationAction;
}

export interface INotificationPayload {
  timestamp?: number;
}

export interface INotification {
  id: number;
  type: INotificationType;
  title: string;
  body: string;
  thumbnail: string | null;
  created_at: string;
  is_read: boolean;
  payload: INotificationPayload;
}

export enum ENotificationStatus {
  UNREAD = "unread",
  READ = "read",
}

export interface IGetNotificationsRequest {
  page: number;
  status?: ENotificationStatus;
}

export enum ELinkActionType {
  STATISTICS = "statistics",
  CLIENTS = "clients",
  PENDING_APPOINTMENTS = "pendingAppointments",
  CALENDAR = "calendar",
}
