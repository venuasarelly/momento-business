import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import clsx from "clsx";
import sharedConstants from "@/shared/constants";
import DeleteIcon from "@/assets/icons/delete-icon.svg";
import IconButton from "../buttons/icon-button.component";
import colors from "../theme/colors";
import { Text } from "../text.component";
import HourWheelDrawer from "../hour-wheel-drawer.component";

enum EWheelType {
  START = "start",
  END = "end",
}
const { START, END } = EWheelType;
const { addTitleToBreak } = sharedConstants;

interface Props {
  onChange: (isStart: boolean, value: string) => void;
  startTime?: string;
  endTime?: string;
  onEditNote?: () => void;
  note?: string;
  onDelete?: () => void;
  className?: string;
}

const HourRangeInput = ({
  startTime,
  endTime,
  onEditNote,
  note,
  onDelete,
  onChange,
  className,
}: Props) => {
  const [pickerTarget, setPickerTarget] = useState<EWheelType>();

  const handleTimeSelect = (value: string) => {
    const isStart = pickerTarget === START;
    onChange(isStart, value);
    setPickerTarget(undefined);
  };

  const deleteButton = (
    <IconButton
      Icon={DeleteIcon}
      onPress={onDelete!}
      color={colors.textPrimary}
    />
  );

  const showDeleteNextToInputs = onDelete && !onEditNote;

  return (
    <View className={clsx("gap-4 py-3", className)}>
      {onEditNote && (
        <View className={"flex-row gap-3 justify-between items-center"}>
          <Text
            text={note || addTitleToBreak}
            className={"underline"}
            size={"text-xl"}
            onPress={onEditNote}
          />
          {onDelete && deleteButton}
        </View>
      )}
      <View className={"flex-row gap-3 items-center"}>
        <Pressable
          className={"border border-gray rounded-md p-3 flex-1"}
          onPress={() => setPickerTarget(END)}
        >
          <Text text={endTime || "--:--"} />
        </Pressable>
        <Text text="–" />
        <Pressable
          className={"border border-gray rounded-md p-3 flex-1"}
          onPress={() => setPickerTarget(START)}
        >
          <Text text={startTime || "--:--"} />
        </Pressable>
        {showDeleteNextToInputs && (
          <View className={"justify-end pb-0.5"}>{deleteButton}</View>
        )}
      </View>
      <HourWheelDrawer
        open={!!pickerTarget}
        onClose={() => setPickerTarget(undefined)}
        onSave={handleTimeSelect}
        selectedTime={pickerTarget === START ? startTime : endTime}
      />
    </View>
  );
};

export default HourRangeInput;
