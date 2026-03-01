import { Linking } from "react-native";
import moment from "moment";
import { ItemType } from "react-native-wheel-picker-expo/lib/typescript/types";
import {
  EAvailibilityAction,
  EEventStatus,
  IAppointmentRequest,
  IAvailabilityTime,
  IPostAppointment,
  ISchedule,
  ITimeSlot,
} from "@/shared/types";
import { IAvailabilityActionRequest } from "@/shared/requests";
import sharedConstants from "@/shared/constants";
import {
  convertTimeToTimestamp,
  convertToUserTimezone,
  formatDateToISO,
  formatTime,
  formatTimeFromISOString,
  timeToMinutes,
} from "./date-helpers";
import getSchedule from "../api/business/get-schedule";

const { BREAK, VACANT, DISABLE } = EEventStatus;
const {
  ADD_BREAK,
  ADD_SLOT,
  DISABLE_BREAK,
  DISABLE_SLOT,
  EDIT_BREAK,
  EDIT_SLOT,
} = EAvailibilityAction;
const { breakTitle, availabilitySubmitDisabledMasseges } = sharedConstants;
const {
  format,
  slotLength,
  slotTime,
  unfillFields,
  overlapError,
  flippedError,
} = availabilitySubmitDisabledMasseges;

export const HOUR_HEIGHT = 189; // 151 * 1.25 = 188.75, rounded to 189
const HALF_HOUR_HEIGHT = 88; // 70 * 1.25 = 87.5, rounded to 88
const GAP_HEIGHT = 10; // 8 * 1.25 = 10
const MINUTES_IN_HOUR = 60;
const MINUTES_IN_HALF_HOUR = 30;

export const mergeSlots = (slots: ITimeSlot[]) => {
  const merged: ITimeSlot[] = [];
  let currentSlot: ITimeSlot | null = null;

  slots.forEach((slot) => {
    const isVacant =
      slot.status === VACANT || (slot.status === DISABLE && !slot.appointment);

    if (isVacant) {
      if (currentSlot) {
        merged.push(currentSlot);
        currentSlot = null;
      }
      return;
    }

    const isSameEvent =
      currentSlot &&
      slot.status === currentSlot.status &&
      ((!!slot.appointment &&
        slot.appointment?.id === currentSlot.appointment?.id) ||
        (slot.status === BREAK &&
          slot.break_id === currentSlot.break_id &&
          !currentSlot.appointment &&
          !slot.appointment));

    if (isSameEvent) {
      currentSlot = { ...(currentSlot as ITimeSlot), end_time: slot.end_time };
    } else {
      if (currentSlot) merged.push(currentSlot);
      currentSlot = { ...slot };
    }
  });

  if (currentSlot) merged.push(currentSlot);
  return merged;
};

export const getEventData = (event: ITimeSlot) => {
  const startMoment = moment(convertToUserTimezone(event.start_time));
  const endMoment = moment(convertToUserTimezone(event.end_time));

  const startHour = startMoment.hour();
  const startMinutes = startMoment.minutes();
  const endHour = endMoment.hour();
  const endMinutes = endMoment.minutes();

  const minutesFromMidnight = startHour * MINUTES_IN_HOUR + startMinutes;
  const endMinutesFromMidnight = endHour * MINUTES_IN_HOUR + endMinutes;

  const top =
    Math.floor(minutesFromMidnight / MINUTES_IN_HOUR) * HOUR_HEIGHT +
    Math.floor((minutesFromMidnight % MINUTES_IN_HOUR) / MINUTES_IN_HALF_HOUR) *
      (HALF_HOUR_HEIGHT + GAP_HEIGHT) +
    ((minutesFromMidnight % MINUTES_IN_HALF_HOUR) / MINUTES_IN_HALF_HOUR) *
      HALF_HOUR_HEIGHT;

  const durationInMinutes = endMinutesFromMidnight - minutesFromMidnight;

  const shouldSubtractGap =
    endMinutes === 0 || endMinutes === MINUTES_IN_HALF_HOUR;

  let height =
    Math.floor(durationInMinutes / MINUTES_IN_HOUR) * HOUR_HEIGHT +
    Math.floor((durationInMinutes % MINUTES_IN_HOUR) / MINUTES_IN_HALF_HOUR) *
      (HALF_HOUR_HEIGHT + GAP_HEIGHT) +
    ((durationInMinutes % MINUTES_IN_HALF_HOUR) / MINUTES_IN_HALF_HOUR) *
      HALF_HOUR_HEIGHT;

  if (shouldSubtractGap && height > HALF_HOUR_HEIGHT) {
    height -= GAP_HEIGHT;
  }

  const label = event.appointment
    ? event.appointment?.service.name
    : event.status === EEventStatus.BREAK
    ? event.break_note || breakTitle
    : "";

  const timeRange = `${formatTime(startHour, startMinutes)} - ${formatTime(
    endHour,
    endMinutes,
  )}`;

  const isSmall = durationInMinutes < 30;

  return { top, height, label, timeRange, isSmall };
};

export const addServiceTime = (time: string, serviceTime: number): string => {
  const [hour, minutes] = time.split(":").map(Number);
  let newMinutes = minutes + serviceTime;

  let newHour = hour + Math.floor(newMinutes / MINUTES_IN_HOUR);
  newMinutes = newMinutes % MINUTES_IN_HOUR;

  const formattedTime = `${newHour.toString().padStart(2, "0")}:${newMinutes
    .toString()
    .padStart(2, "0")}`;

  return formattedTime;
};

export const getMonthSchedule = async (startDate: Date, endDate: Date) => {
  const startTime = moment(startDate).startOf("day").unix();
  const endTime = moment(endDate).endOf("day").unix();
  return await getSchedule(startTime, endTime);
};

const getDaysWithFreeSlots = (availableDays?: ISchedule[]) => {
  const daysWithFreeSlots = [] as number[];
  availableDays?.forEach((day) => {
    if (day.slots.some((slot) => slot.status === EEventStatus.VACANT)) {
      daysWithFreeSlots.push(day.day);
    }
  });

  return daysWithFreeSlots;
};

const getDaysWithAppointment = (availableDays?: ISchedule[]) => {
  const daysWithFreeSlots = [] as number[];
  availableDays?.forEach((day) => {
    if (day.slots.some((slot) => slot.status === EEventStatus.BOOKED)) {
      daysWithFreeSlots.push(day.day);
    }
  });

  return daysWithFreeSlots;
};

export const getOpenDays = async (startDate: Date, endDate: Date) => {
  const monthSchedule = await getMonthSchedule(startDate, endDate);
  return getDaysWithFreeSlots(monthSchedule);
};

export const getBusyDays = async (startDate: Date, endDate: Date) => {
  const monthSchedule = await getMonthSchedule(startDate, endDate);
  return getDaysWithAppointment(monthSchedule);
};

export const filterAvailableSlots = (
  items: ItemType[],
  serviceDuration: number = 15,
) => {
  const roundedDuration = Math.ceil(serviceDuration / 15) * 15;

  const durationInSlots = Math.max(15, roundedDuration) / 15;

  return items.filter((item, index) => {
    const canBook = index + durationInSlots - 1 < items.length;

    if (!canBook) return false;

    let valid = true;
    Array.from({ length: durationInSlots - 1 }).forEach((_, j) => {
      const prevValue = parseInt(items[index + j].value.split("-")[1], 10);
      const nextValue = parseInt(items[index + j + 1].value.split("-")[1], 10);
      if (nextValue !== prevValue + 900) {
        valid = false;
      }
    });

    return valid;
  });
};

export const getPostAppointmentRequest = (
  appointment: IAppointmentRequest,
): IPostAppointment => {
  const { note, selectedService, selectedStartHour, selectedUser } =
    appointment;

  return {
    service_id: selectedService!.id,
    slot_id: selectedStartHour!.value,
    contact_id: selectedUser!.id,
    note: note || "",
  };
};

export const getAppointmentRequest = (
  event: ITimeSlot,
): IAppointmentRequest | undefined => {
  const { appointment, id, start_time } = event;

  if (!appointment) return;

  const { service, note, contact } = appointment;
  const { id: contactId, user, name } = contact;

  return {
    selectedDate: new Date(start_time),
    selectedService: service,
    selectedStartHour: {
      value: id,
      label: formatTimeFromISOString(start_time),
    },
    note,
    selectedUser: { user: user, id: contactId, name },
  };
};

const convertSlotTimes = (
  slot: IAvailabilityTime,
  selectedDate: Date,
): IAvailabilityActionRequest => ({
  ...slot,
  start: convertTimeToTimestamp(selectedDate, slot.start),
  end: convertTimeToTimestamp(selectedDate, slot.end),
  date: formatDateToISO(selectedDate),
});

const processSlots = (
  slots: IAvailabilityTime[],
  actions: {
    add: EAvailibilityAction;
    edit: EAvailibilityAction;
    disable: EAvailibilityAction;
  },
  selectedDate: Date,
) => {
  const addRequests: IAvailabilityActionRequest[] = [];
  const editRequests: IAvailabilityActionRequest[] = [];
  const disableRequests: IAvailabilityActionRequest[] = [];

  slots.forEach((slot) => {
    const convertedSlot = convertSlotTimes(slot, selectedDate);
    if (!convertedSlot.id) addRequests.push(convertedSlot);
    else if (convertedSlot._destroy) disableRequests.push(convertedSlot);
    else if (convertedSlot.edited) editRequests.push(convertedSlot);
  });

  return [
    ...(disableRequests.length
      ? [{ action: actions.disable, data: disableRequests }]
      : []),
    ...(editRequests.length
      ? [{ action: actions.edit, data: editRequests }]
      : []),
    ...(addRequests.length ? [{ action: actions.add, data: addRequests }] : []),
  ];
};

export const getAvailabilityActionsArrays = (
  availabilitySlots: IAvailabilityTime[],
  breaks: IAvailabilityTime[],
  selectedDate: Date,
) => {
  const result = [];

  const hasMeaningfulSlot = !(
    availabilitySlots.length === 1 &&
    !availabilitySlots[0].start &&
    !availabilitySlots[0].end
  );

  const hasMeaningfulBreak = !(
    breaks.length === 1 &&
    !breaks[0].start &&
    !breaks[0].end
  );

  if (hasMeaningfulSlot) {
    result.push(
      ...processSlots(
        availabilitySlots,
        {
          add: ADD_SLOT,
          edit: EDIT_SLOT,
          disable: DISABLE_SLOT,
        },
        selectedDate,
      ),
    );
  }

  if (hasMeaningfulBreak) {
    result.push(
      ...processSlots(
        breaks,
        {
          add: ADD_BREAK,
          edit: EDIT_BREAK,
          disable: DISABLE_BREAK,
        },
        selectedDate,
      ),
    );
  }

  return result;
};

export const getIsAvailabilitySubmitDisabledData = (
  availabilitySlots: IAvailabilityTime[],
  breaks: IAvailabilityTime[],
  disableDayRequests: IAvailabilityActionRequest[],
) => {
  let submitDisabledData = { disabled: false, message: "" };
  if (disableDayRequests.length) return submitDisabledData;

  const groups = [
    { type: "availability", items: availabilitySlots },
    { type: "break", items: breaks },
  ];

  for (const group of groups) {
    const active = group.items.filter(({ _destroy }) => !_destroy);

    const unfilled = active.filter(({ start, end }) => !start && !end);
    const partiallyFilled = active.filter(
      ({ start, end }) => (!!start && !end) || (!start && !!end),
    );

    if (partiallyFilled.length > 0) {
      return { disabled: true, message: unfillFields };
    }

    if (unfilled.length > 0) {
      const allowed = unfilled.length === 1 && active.length === 1;
      if (!allowed) {
        return { disabled: true, message: unfillFields };
      }
      continue;
    }

    for (const { start, end } of active) {
      const startMinutes = timeToMinutes(start!);
      const endMinutes = timeToMinutes(end!);

      if (endMinutes - startMinutes < 15) {
        return { disabled: true, message: slotLength };
      }

      if ((endMinutes - startMinutes) % 15 !== 0) {
        return { disabled: true, message: slotTime };
      }
    }

    const flippedTimes = active.filter(({ start, end }) => start! > end!);
    if (flippedTimes.length > 0) {
      return { disabled: true, message: flippedError };
    }

    const filled = active.filter(({ start, end }) => start && end);
    if (filled.length > 1) {
      const sorted = [...filled].sort((a, b) =>
        a.start!.localeCompare(b.start!),
      );

      const hasOverlap = sorted.some(
        (current, index, arr) =>
          index > 0 && current.start! < arr[index - 1].end!,
      );

      if (hasOverlap) {
        return { disabled: true, message: overlapError };
      }
    }
  }

  return submitDisabledData;
};

export const callPhone = (phone: string) => {
  Linking.openURL(`tel:${phone}`).catch((err) =>
    console.error("Failed to open phone dialer:", err),
  );
};
