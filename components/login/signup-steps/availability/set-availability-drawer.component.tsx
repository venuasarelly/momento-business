import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import TimeRanges from "@/components/time-ranges/time-ranges.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import Drawer from "@/styles/drawer.component";
import { ETextColor, Text } from "@/styles/text.component";
import { IAvailability, IAvailabilityTime } from "@/shared/types";
import sharedConstants from "@/shared/constants";
import constants from "../../login.constants";
import WeekDays from "./week-days.component";

const { openingHoursTitle, addToMoreDays, overlapError, flippedError } =
  constants;
const { change } = sharedConstants;

interface Props {
  day: string;
  data: IAvailability | undefined;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: IAvailabilityTime[]) => void;
  onSave: (day: string[], editData: IAvailabilityTime[]) => void;
}

const SetAvailabilityDrawer = ({
  day,
  data,
  isOpen,
  onClose,
  onUpdate,
  onSave,
}: Props) => {
  const [selectedDays, setSelectedDays] = useState([day]);

  useEffect(() => {
    setSelectedDays([day]);
  }, [isOpen]);

  useEffect(() => {
    if (
      isOpen &&
      (!data?.time ||
        data.time.length === 0 ||
        data.time.every((t) => t._destroy))
    ) {
      onUpdate([{ start: "", end: "" }]);
    }
  }, [isOpen, data, onUpdate]);

  const onCloseAndSave = () => {
    if (isAddDisabled) return;
    onSave(selectedDays, data?.time!);
    onClose();
  };

  const hasOverlap = useMemo(() => {
    if (!data?.time) return false;

    const sorted = [...data.time]
      .filter((t) => t.start && t.end && !t._destroy)
      .sort((a, b) => a.start.localeCompare(b.start));

    return sorted.some(
      (current, index, arr) => index > 0 && current.start < arr[index - 1].end,
    );
  }, [data?.time]);

  const areHoursFlipped = useMemo(() => {
    if (!data?.time) return false;

    return data.time.some((t) => t.start && t.end && t.start > t.end);
  }, [data?.time]);

  const isAddDisabled =
    !data?.time ||
    data.time.some((time) => Object.values(time).some((value) => !value)) ||
    hasOverlap ||
    areHoursFlipped;

  const showError = hasOverlap || areHoursFlipped;

  return (
    <Drawer
      title={openingHoursTitle(selectedDays)}
      isOpen={isOpen}
      onClose={onClose}
    >
      <View className={"gap-3"}>
        <TimeRanges data={data?.time ?? []} onUpdate={onUpdate} />
        <Text text={addToMoreDays} semiBold />
        <WeekDays
          selectedDays={selectedDays}
          setSelectedDays={setSelectedDays}
          day={day}
        />
        {showError && (
          <Text
            text={hasOverlap ? overlapError : flippedError}
            className={"text-center"}
            color={ETextColor.DANGER}
          />
        )}
        <Button
          type={EButtonType.PRIMARY}
          label={change}
          onPress={onCloseAndSave}
          disabled={isAddDisabled}
        />
      </View>
    </Drawer>
  );
};

export default SetAvailabilityDrawer;
