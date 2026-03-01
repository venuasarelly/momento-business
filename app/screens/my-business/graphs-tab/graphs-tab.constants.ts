const constants = {
  dataPreviewTitle: "תצוגת נתונים",
  previewSwitchTags: [
    { id: 1, name: "חודשית" },
    { id: 2, name: "שנתית" },
  ],
  selectMonthTitle: "בחירת חודש",
  selectYearTitle: "בחירת שנה",
  gainTitle: (isMonthTab: boolean) =>
    `הכנסה ${isMonthTab ? "חודשית" : "שנתית"} כוללת`,
  gainPreview: (gain: number) => `₪${gain.toLocaleString()}`,
  usersTotalTitle: (isMonthTab: boolean) =>
    `סה״כ לקוחות ${isMonthTab ? "החודש" : "השנה"}`,
  userTypeChartTitle: "התפלגות לקוחות לפי סוג",
  userGenderChartTitle: "התפלגות לקוחות לפי מגדר",
  userAgeChartTitle: "התפלגות לקוחות לפי גיל",
  userDistrictChartTitle: "התפלגות לקוחות לפי מיקום בארץ",
  servicesAndIncomeTitle: "שירותים והכנסות",
  serviceDataSubtitle: (hours: number, clients: number) =>
    `${hours} שעות עבודה, ${clients} לקוחות`,
  noDataText: "אין נתונים להצגה",
};

export default constants;
