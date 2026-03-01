import moment from "moment";
import tzMoment from "moment-timezone";
import sharedConstants from "@/shared/constants";

const { days, fullMonthNames, shortMonthNames, shortDaysHeb, shortDays } =
  sharedConstants;

export const HOUR_MILLISECONDS = 60 * 60 * 1000;

export const getHebrewDayName = (date: Date) => {
  return days[date.getDay()];
};

export const getTimeLeft = (seconds: number) => {
  if (seconds <= 0) return "00:00";

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");

  return hours > 0 ? `${hours}:${minutes}:${secs}` : `${minutes}:${secs}`;
};

export const getFirstDayOfMonth = (date?: Date) => {
  const day = moment.utc(date).startOf("day");
  return day.startOf("month").startOf("day").toDate();
};

export const getLastDayOfMonth = (date?: Date) => {
  const day = moment.utc(date).startOf("day");
  return day.endOf("month").endOf("day").toDate();
};

export const changeMonth = (date: Date, addMonths: number) => {
  const day = moment.utc(date).startOf("day").add(addMonths, "months");
  return day.toDate();
};

export const addDaysToDate = (givenDate: Date, count: number) => {
  const date = moment.utc(givenDate);
  return date.add(count, "days").toDate();
};

export const areSameDate = (first: Date, second: Date) => {
  return moment.utc(first).isSame(moment.utc(second), "day");
};

export const hasNotPassed = (date: Date) => {
  const day = moment.utc(date);
  return day.startOf("day").isSameOrAfter(moment().utc().startOf("day"));
};

export const formatHebrewDate = (date: Date) => {
  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  const formattedDate = `${day} ${fullMonthNames[month]} ${year}`;
  return formattedDate;
};

export const formatFullHebrewDate = (date: Date): string => {
  const dayOfWeek = date.getDay();
  const weekday = shortDaysHeb[dayOfWeek];
  const formattedDate = formatHebrewDate(date);

  return `יום ${weekday}׳ ${formattedDate}`;
};

export const formatShortHebrewDate = (date: Date): string => {
  const dayOfWeek = date.getDay();
  const weekday = shortDaysHeb[dayOfWeek];
  const day = date.getDate();
  const month = date.getMonth();

  const formattedDate = `${day} ב${shortMonthNames[month]}`;

  return `יום ${weekday}׳ ${formattedDate}`;
};

export const getShortTimestamp = (date: Date) =>
  Math.floor(date.getTime() / 1000);

export const formatTime = (hour: number, minutes: number) =>
  `${hour.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;

export const daysMapHebToEng = Object.fromEntries(
  shortDaysHeb.map((value, index) => [value, shortDays[index]]),
);

export const daysMapEngToHeb = Object.fromEntries(
  shortDays.map((value, index) => [value, shortDaysHeb[index]]),
);

export const formatTimeFromISOString = (dateString: string) => {
  const userTime = convertToUserTimezone(dateString);

  const date = new Date(userTime);

  const options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
};

export const formatTimes = (startTime: string, endTime: string) =>
  `${formatTimeFromISOString(startTime)} - ${formatTimeFromISOString(endTime)}`;

export const convertToUserTimezone = (dateString: string) => {
  const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const date = tzMoment(dateString).tz(userTimezone, true);

  return date.format("YYYY-MM-DDTHH:mm:ss.SSSZ");
};

export const formatDateToISO = (date: Date) => {
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  };

  return new Intl.DateTimeFormat("en-CA", options).format(date);
};

export const convertTimeToTimestamp = (date: Date, time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  date.setHours(hours, minutes, 0, 0);
  return getShortTimestamp(date);
};

export const timeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export const formatDateToCustomFormat = (dateString: string): string => {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
};

export const getYearsSince2025 = () => {
  const startYear = 2025;
  const currentYear = new Date().getFullYear();
  return Array.from(
    { length: currentYear - startYear + 1 },
    (_, i) => startYear + i,
  );
};

export const getDiff = (startTime: string) => {
  const target = new Date(new Date(startTime).getTime() - HOUR_MILLISECONDS);
  return target.getTime() - new Date().getTime();
};

export const getShortDate = (dateString: Date, seperator = ".") => {
  const date = new Date(dateString);
  const day = date.getUTCDate();
  const month = date.getUTCMonth() + 1;
  const year = date.getUTCFullYear() % 100;

  return `${day}${seperator}${month}${seperator}${year}`;
};

const formatDate = (date: Date) => {
  const day = date.getDate();
  const month = fullMonthNames[date.getMonth()];

  return `${day} ב${month}`;
};

export const formatRelativeTime = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInHours = diffInMs / (1000 * 60 * 60);

  if (diffInHours < 1) {
    return "ממש עכשיו";
  }
  if (diffInHours < 24) {
    return `לפני ${Math.floor(diffInHours)} שעות`;
  }
  return formatDate(date);
};
