import { ENotificationAction } from "@/shared/types";

const {
  OPEN_APP,
  SHOW_CALENDAR,
  SHOW_CLIENTS,
  SHOW_PENDING_APPOINTMENTS,
  SHOW_STATISTICS,
} = ENotificationAction;

const constants = {
  title: "התראות",
  unread: (count?: number) => `לא נקראו${count ? ` (${count})` : ""}`,
  all: "הכל",
  notificationButtonTitles: {
    [OPEN_APP]: "אוקיי, תודה!",
    [SHOW_CALENDAR]: "לצפייה ביומן",
    [SHOW_CLIENTS]: "לצפייה בלקוחות",
    [SHOW_PENDING_APPOINTMENTS]: "סגירה",
    [SHOW_STATISTICS]: "לצפייה בסטטיסטיקות",
  },
  noNotificationsText: "אין התראות להצגה",
};

export default constants;
