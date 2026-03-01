import { useState } from "react";
import { TouchableOpacity } from "react-native";
import clsx from "clsx";
import ChooseDateDrawer from "@/styles/choose-date-drawer.component";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import {
  formatFullHebrewDate,
  formatHebrewDate,
} from "@/utils/helpers/date-helpers";
import ArrowDownIcon from "@/assets/icons/arrow-down-icon.svg";

const { textPrimary, primary } = colors;

interface Props {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  isFullDate?: boolean;
  getOpenDays?: (startDate: Date, endDate: Date) => Promise<number[]>;
  canSelectPastDays?: boolean;
  showBusyDaysIndicator?: boolean;
}

const ChooseDateButton = ({
  selectedDate,
  setSelectedDate,
  isFullDate,
  getOpenDays,
  canSelectPastDays,
  showBusyDaysIndicator,
}: Props) => {
  const [selectDateModalOpen, setSelectDateModalOpen] = useState(false);

  const onOpenSelectDateModal = () => setSelectDateModalOpen(true);
  const onCloseSelectDateModal = () => setSelectDateModalOpen(false);

  return (
    <>
      <TouchableOpacity
        className={clsx(
          "flex-row items-center gap-2 self-start py-1 px-3 rounded-3xl",
          isFullDate && "bg-grayBackground",
        )}
        onPress={onOpenSelectDateModal}
      >
        <Text
          text={
            isFullDate
              ? formatFullHebrewDate(selectedDate)
              : formatHebrewDate(selectedDate)
          }
          semiBold
        />
        <ArrowDownIcon color={isFullDate ? primary : textPrimary} />
      </TouchableOpacity>
      <ChooseDateDrawer
        isOpen={selectDateModalOpen}
        onClose={onCloseSelectDateModal}
        date={selectedDate}
        onDateSelect={setSelectedDate}
        getOpenDays={getOpenDays}
        canSelectPastDays={canSelectPastDays}
        showBusyDaysIndicator={showBusyDaysIndicator}
      />
    </>
  );
};

export default ChooseDateButton;
