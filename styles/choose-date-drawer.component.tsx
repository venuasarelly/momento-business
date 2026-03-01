import { useEffect, useState } from "react";
import { View } from "react-native";
import Drawer from "@/styles/drawer.component";
import { getFirstDayOfMonth } from "@/utils/helpers/date-helpers";
import sharedConstants from "@/shared/constants";
import MonthlyCalendar from "./monthly-calendar.component";

const { chooseDateTitle } = sharedConstants;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDateSelect: (selectedDate: Date) => void;
  date: Date;
  getOpenDays?: (startDate: Date, endDate: Date) => Promise<number[]>;
  canSelectPastDays?: boolean;
  title?: string;
  showBusyDaysIndicator?: boolean;
}

const ChooseDateDrawer = ({
  isOpen,
  onClose,
  onDateSelect,
  date,
  getOpenDays,
  canSelectPastDays,
  title = chooseDateTitle,
  showBusyDaysIndicator,
}: Props) => {
  const [firstDayOfMonth, setFirstDayOfMonth] = useState(
    getFirstDayOfMonth(date),
  );

  useEffect(() => {
    isOpen && setFirstDayOfMonth(getFirstDayOfMonth(date));
  }, [date]);

  const onSelectDate = (date: Date) => {
    onDateSelect(date);
    onClose();
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={title}>
      <View className={"gap-6 py-4"}>
        <MonthlyCalendar
          selectedDate={date}
          setSelectedDate={onSelectDate}
          firstDayOfMonth={firstDayOfMonth}
          setFirstDayOfMonth={setFirstDayOfMonth}
          getOpenDays={getOpenDays}
          canSelectPastDays={canSelectPastDays}
          showBusyDaysIndicator={showBusyDaysIndicator}
        />
      </View>
    </Drawer>
  );
};

export default ChooseDateDrawer;
