import EditIcon from "@/assets/icons/edit-icon.svg";
import GiftIcon from "@/assets/icons/gift-icon.svg";
import CancelIcon from "@/assets/icons/cancel-icon.svg";
import DeleteIcon from "@/assets/icons/delete-icon.svg";
import NotesIcon from "@/assets/icons/big-notes-icon.svg";
import PhoneIcon from "@/assets/icons/big-phone-icon.svg";

const constants = {
  previewSwitchTags: [
    { id: 1, name: "יום" },
    { id: 2, name: "חודש" },
  ],
  hours: Array.from({ length: 24 }, (_, i) =>
    i < 10 ? `0${i}:00` : `${i}:00`,
  ),
  halfHourSlots: Array.from({ length: 48 }, (_, i) => ({
    label: `${Math.floor(i / 2)
      .toString()
      .padStart(2, "0")}:${i % 2 === 0 ? "00" : "30"}`,
  })),
  pendingApproval: "ממתין לאישור",
  twoNotesFound: "נמצאו 2 הערות",
  oneNoteFound: "נמצאה הערה אחת",
  appointmentNoteTitle: "הערה על תור",
  userNoteTitle: (userName: string) => `הערה על לקוח (${userName})`,
  appointmentMenuTitle: (serviceName: string, userName: string) =>
    `${serviceName} עם ${userName ?? "לקוח"}`,
  appointmentMenuOptions: (
    onEditPress: () => void,
    onPhonePress?: () => void,
    onNotesPress?: () => void,
    onMessagePress?: () => void,
    onDeletePress?: () => void,
  ) => {
    const items = [
      { name: "צפייה ועריכת פרטי תור", Icon: EditIcon, onPress: onEditPress },
    ];
    if (onPhonePress) {
      items.push({
        name: "שיחה טלפונית עם הלקוח.ה",
        Icon: PhoneIcon,
        onPress: onPhonePress,
      });
    }
    if (onNotesPress) {
      items.push({
        name: "הצגת הערות",
        Icon: NotesIcon,
        onPress: onNotesPress,
      });
    }
    if (onMessagePress) {
      items.push({
        name: "שליחת הטבה ללקוח",
        Icon: GiftIcon,
        onPress: onMessagePress,
      });
    }
    if (onDeletePress) {
      items.push({
        name: "ביטול תור",
        Icon: CancelIcon,
        onPress: onDeletePress,
      });
    }

    return items;
  },
  breakMenuOptions: (onEditPress: () => void, onDeletePress: () => void) => [
    { name: "עריכת משבצת", Icon: EditIcon, onPress: onEditPress },
    {
      name: "מחיקת משבצת",
      Icon: DeleteIcon,
      onPress: onDeletePress,
    },
  ],
};

export default constants;
