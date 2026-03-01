import LogoutIcon from "@/assets/icons/logout-icon.svg";
import CancelIcon from "@/assets/icons/cancel-icon.svg";
import EditIcon from "@/assets/icons/edit-icon.svg";

const constants = {
  logoutTitle: "להתנתק מהחשבון ?",
  logout: "התנתקות",
  settingsTitle: "הגדרות",
  deleteAccountValidationTitle: "מחיקת חשבון העסק",
  deleteAccountValidationSubtitle:
    "שימו לב, מחיקת החשבון עשויה להימשך מספר ימי עסקים. האם אתם בטוחים שתרצו להמשיך?",
  deleteAccountSubtitle:
    "הבקשה שלך התקבלה ואישור יישלח אליך למייל בקרוב. נשמח לשמוע מה הוביל להחלטה למחוק את החשבון",
  deleteAccountTitle: "מחיקת חשבון העסק התקבלה",
  continueToDeleteTitle: "להמשיך ולמחוק את החשבון",
  keepActiveTitle: "השאירו את החשבון שלי פעיל",
  endTitle: "סיום",
  deleteReasonTitle: "סיבת המחיקה (לא חובה)",
  deletePlaceholder: "המלצה על כתיבה",
  settingsMenuOptions: (
    onEditPress: () => void,
    onLogoutPress: () => void,
    onDeleteAccountPress: () => void,
  ) => [
    { name: "עריכת עמוד העסק", Icon: EditIcon, onPress: onEditPress },
    { name: "התנתקות מהחשבון", Icon: LogoutIcon, onPress: onLogoutPress },
    {
      name: "מחיקת חשבון בית עסק",
      Icon: CancelIcon,
      onPress: onDeleteAccountPress,
    },
  ],
};

export default constants;
