import { useState } from "react";
import { FlatList, View } from "react-native";
import { daysMapHebToEng } from "@/utils/helpers/date-helpers";
import { IAvailability, IAvailabilityTime } from "@/shared/types";
import sharedConstants from "@/shared/constants";
import DayCard from "./day-card.component";
import SetAvailabilityDrawer from "./set-availability-drawer.component";

const { shortDaysHeb, shortDays } = sharedConstants;

interface Props {
  availability: IAvailability[];
  setAvailability: React.Dispatch<React.SetStateAction<IAvailability[]>>;
  setError: React.Dispatch<React.SetStateAction<boolean>>;
}

const AvailabilityStepContent = ({
  availability,
  setAvailability,
  setError,
}: Props) => {
  const [availabilityDrawerOpen, setAvailabilityDrawerOpen] = useState(false);
  const [editDay, setEditDay] = useState<string | undefined>();
  const [editDayData, setEditDayData] = useState<IAvailability | undefined>();

  const onEditDay = (day: string, dayData: IAvailability | undefined) => () => {
    setAvailabilityDrawerOpen(true);
    setEditDay(day);
    setEditDayData(dayData ? JSON.parse(JSON.stringify(dayData)) : undefined);
    setError(false);
  };

  const onUpdateEditDay = (data: IAvailabilityTime[]) => {
    setEditDayData((prev) => ({ ...prev!, time: data }));
  };

  const onUpdateDay = (days: string[], time: IAvailabilityTime[]) => {
    setAvailability((prev) => {
      const newAvailability = [...prev];
      days.forEach((day) => {
        const engDay = daysMapHebToEng[day];
        const dayIndex = newAvailability.findIndex(({ day }) => day === engDay);

        if (dayIndex > -1) {
          newAvailability[dayIndex] = { day: engDay, time };
        } else {
          newAvailability.push({ day: engDay, time });
        }
      });
      return newAvailability;
    });
  };

  const closeAndResetDrawer = () => {
    setAvailabilityDrawerOpen(false);
    setEditDay(undefined);
    setEditDayData(undefined);
  };

  return (
    <>
      <FlatList
        data={shortDaysHeb}
        ItemSeparatorComponent={() => (
          <View className={"h-[1px] w-full bg-gray"} />
        )}
        renderItem={({ item, index }) => {
          const dayData = availability.find(
            (day) => day.day === shortDays[index],
          );

          return (
            <DayCard
              day={item}
              data={dayData}
              onEdit={onEditDay(item, dayData)}
            />
          );
        }}
      />
      <SetAvailabilityDrawer
        day={editDay!}
        data={editDayData}
        isOpen={availabilityDrawerOpen}
        onClose={closeAndResetDrawer}
        onUpdate={onUpdateEditDay}
        onSave={onUpdateDay}
      />
    </>
  );
};

export default AvailabilityStepContent;
