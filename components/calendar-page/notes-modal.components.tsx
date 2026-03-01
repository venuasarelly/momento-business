import { View } from "react-native";
import PopupModal from "@/styles/modals/popup-modal.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";
import { IAppointment } from "@/shared/types";
import NotesIcon from "@/assets/icons/notes-icon.svg";
import constants from "./calendar-page.constants";

const { twoNotesFound, oneNoteFound, appointmentNoteTitle, userNoteTitle } =
  constants;
const { close } = sharedConstants;

interface Props {
  selectedPreviewNotesAppointment?: IAppointment;
  setSelectedPreviewNotesAppointment: (appointment?: IAppointment) => void;
}

const NotesModal = ({
  selectedPreviewNotesAppointment,
  setSelectedPreviewNotesAppointment,
}: Props) => {
  const appointmentNote = selectedPreviewNotesAppointment?.note;
  const contact = selectedPreviewNotesAppointment?.contact;
  const contactComment = contact?.comment;

  const notesInfo = [
    ...(contactComment && contact
      ? [{ title: userNoteTitle(contact.name), note: contactComment }]
      : []),
    ...(appointmentNote
      ? [{ title: appointmentNoteTitle, note: appointmentNote }]
      : []),
  ];

  const notesModalVisible =
    !!selectedPreviewNotesAppointment && notesInfo.length > 0;

  const notesModalTitle =
    notesInfo.length === 2
      ? twoNotesFound
      : notesInfo.length === 1
      ? oneNoteFound
      : "";

  const onCloseNotesModal = () => {
    setSelectedPreviewNotesAppointment(undefined);
  };

  return (
    <PopupModal title={notesModalTitle} visible={notesModalVisible}>
      <View className={"gap-8"}>
        {notesInfo.map((noteInfo, index) => (
          <View key={index} className={"gap-2"}>
            <View className={"flex-row items-center gap-1"}>
              <NotesIcon color={colors.textSecondary} />
              <Text
                text={noteInfo.title}
                semiBold
                color={ETextColor.SECONDARY}
              />
            </View>
            <Text text={noteInfo.note} semiBold />
          </View>
        ))}
        <Button
          label={close}
          onPress={onCloseNotesModal}
          type={EButtonType.PRIMARY}
        />
      </View>
    </PopupModal>
  );
};

export default NotesModal;
