import {
  EClientFilterScope,
  EClientInactivityInterval,
  EClientsSortBy,
  EClientsSortDirection,
  EMenuActionType,
} from "@/shared/types";

const { ALL, APPOINTMENT, BIRTHDAY } = EClientFilterScope;
const { ONE_MONTH, TWO_MONTHS, THREE_MONTHS, SIX_PLUS_MONTHS } =
  EClientInactivityInterval;
const { NAME, NEX_APPOINTMENT } = EClientsSortBy;
const { ASC, DESC } = EClientsSortDirection;

export interface ISortOption {
  name: string;
  sortBy: EClientsSortBy;
  sortDirection: EClientsSortDirection;
}

const constants = {
  upcomingAppointmentsTitle: "תורים קרובים",
  pastAppointmentsTitle: "תורים קודמים",
  appointmentsTitle: "תורים",
  selectTitle: "בחירה",
  promotionsModalTitle: (name: string) => `הטבה ללקוח ${name}`,
  promotionDescriptionStart: (name: string) => `${name} קיבלה ממך`,
  promotionDescriptionDetails: (description: string, until: string) =>
    `${description} עד ${until}`,
  promotionDescriptionEnd: ", איזה כיף!",
  markAsUsed: "סימון הטבה כנוצלה",
  updateExpiresAt: "עדכון תוקף הטבה",
  multiplePromotions:
    " קיבלה ממך יותר מהטבה אחת, ניתן לבצע פעולות על ההטבה בלחיצה על הכפתור",
  menuOptions: [
    { action: EMenuActionType.MARK_AS_USED, label: "סימון הטבה כנוצלה" },
    {
      action: EMenuActionType.UPDATE_EXPIRATION,
      label: "עדכון תוקף הטבה",
    },
  ],
  chooseAll: "בחר הכל",
  selectedAmountTitle: (amount: number) => `${amount} לקוחות נבחרו`,
  scopeFilters: [
    { name: "כל הלקוחות", id: ALL },
    { name: "לקוחות עם תור", id: APPOINTMENT },
    { name: "חוגגים החודש", id: BIRTHDAY },
  ],
  timeFrameOptions: [
    { value: ONE_MONTH, label: "חודש" },
    { value: TWO_MONTHS, label: "חודשיים" },
    { value: THREE_MONTHS, label: "שלושה חודשים" },
    { value: SIX_PLUS_MONTHS, label: "מעל חצי שנה" },
  ],
  sortOptions: [
    { name: "א-ב", sortBy: NAME, sortDirection: ASC },
    {
      name: "תור: הקרוב ביותר",
      sortBy: NEX_APPOINTMENT,
      sortDirection: ASC,
    },
    {
      name: "תור: הרחוק ביותר",
      sortBy: NEX_APPOINTMENT,
      sortDirection: DESC,
    },
  ],
  sortByTitle: "מיון על פי",
  markAsUsedModalTitle: (count: number) => `סימון ${count} הטבות כנוצלו`,
  markAsUsedModalSubtitle:
    "האם לסמן את כל ההטבות שבחרת כנוצלו? שימו לב! לא ניתן לבטל את הפעולה הזו",
  markMultiplePromotions: "סימון הטבות כנוצלו",
  cancelAndClose: "חזרה וביטול",
  noClientsText: "אין לקוחות להצגה",
};

export default constants;
