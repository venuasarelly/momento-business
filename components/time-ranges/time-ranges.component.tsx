import { useEffect, useState } from "react";
import { FlatList, ScrollView, View } from "react-native";
import clsx from "clsx";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import HourRangeInput from "@/styles/input-fields/hour-range-input.component";
import { Text } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import { IAvailabilityTime } from "@/shared/types";
import constants from "./constants";
import BreakTitleDrawer from "./break-title-drawer.components";

const { startTimeField, endTimeField } = sharedConstants;
const { hours, breaks, addHours, addBreak } = constants;

interface Props {
  data: IAvailabilityTime[];
  onUpdate: (data: IAvailabilityTime[]) => void;
  showNote?: boolean;
  className?: string;
}

const TimeRanges = ({ data, onUpdate, showNote, className }: Props) => {
  const [selectedBreakIndex, setSelectedBreakIndex] = useState<number>();

  const onAddHours = () => {
    const newDayTimes = [...(data ?? [])];
    //@ts-ignore
    newDayTimes.push({ [startTimeField.key]: "", [endTimeField.key]: "" });
    onUpdate(newDayTimes);
  };

  const onDeleteTime = (index: number) => () => {
    let newTimes = [...data];
    const doesSlotExists = !!newTimes[index].id;
    if (doesSlotExists) {
      newTimes[index]._destroy = true;
    } else {
      newTimes = data.filter((_, itemIndex) => itemIndex !== index);
    }
    onUpdate(newTimes ?? []);
  };

  const onTimesChange = (index: number) => (start: boolean, value: string) => {
    const newDayTime = [...(data ?? ([] as IAvailabilityTime[]))];
    const key = start ? startTimeField.key : endTimeField.key;
    newDayTime[index] = { ...newDayTime[index], [key]: value, edited: true };
    onUpdate(newDayTime);
  };

  const selectedBreakIndexExists = selectedBreakIndex !== undefined;

  const onNoteChange = (value: string) => {
    if (!selectedBreakIndexExists) return;

    const newDayTime = [...(data ?? ([] as IAvailabilityTime[]))];
    newDayTime[selectedBreakIndex] = {
      ...newDayTime[selectedBreakIndex],
      note: value,
      edited: true,
    };
    onUpdate(newDayTime);
    setSelectedBreakIndex(undefined);
  };

  const openBreakTitleDrawer = (index: number) => () =>
    setSelectedBreakIndex(index);
  const closeBreakTitleDrawer = () => setSelectedBreakIndex(undefined);

  return (
    <View className={clsx("gap-3", className)}>
      <Text text={showNote ? breaks : hours} />
      <ScrollView className={"gap-2 max-h-96"}>
        <FlatList
          data={data}
          scrollEnabled={false}
          renderItem={({ item, index }) => {
            if (item._destroy) return <></>;

            const visibleItems = data.filter((item) => !item._destroy);
            const showDelete = visibleItems.length > 1;

            return (
              <HourRangeInput
                startTime={item?.start}
                endTime={item?.end}
                onDelete={showDelete ? onDeleteTime(index) : undefined}
                onChange={onTimesChange(index)}
                onEditNote={showNote ? openBreakTitleDrawer(index) : undefined}
                note={item.note}
                className={clsx(
                  index !== data.length - 1 && "border-b-[1px] border-gray",
                )}
              />
            );
          }}
        />
      </ScrollView>
      <Button
        type={EButtonType.GHOST_PRIMARY}
        label={showNote ? addBreak : addHours}
        onPress={onAddHours}
      />
      {showNote && (
        <BreakTitleDrawer
          isOpen={selectedBreakIndexExists}
          onClose={closeBreakTitleDrawer}
          onSave={onNoteChange}
          title={
            selectedBreakIndexExists
              ? [...(data ?? ([] as IAvailabilityTime[]))][selectedBreakIndex]
                  .note
              : undefined
          }
        />
      )}
    </View>
  );
};

export default TimeRanges;
