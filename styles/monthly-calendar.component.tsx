import { useEffect, useState } from "react";
import { FlatList, Pressable, ScrollView, View } from "react-native";
import clsx from "clsx";
import {
  addDaysToDate,
  areSameDate,
  getLastDayOfMonth,
  changeMonth,
  hasNotPassed,
} from "@/utils/helpers/date-helpers";
import sharedConstants from "@/shared/constants";
import BackIcon from "@/assets/icons/back-icon.svg";
import { ETextColor, Text } from "./text.component";
import colors from "./theme/colors";
import { getBusyDays } from "@/utils/helpers/event-helpers";

const { shortDaysHeb, fullMonthNames, monthDays } = sharedConstants;
const { WHITE, SECONDARY, DEFAULT, PRIMARY } = ETextColor;

interface Props {
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  firstDayOfMonth: Date;
  setFirstDayOfMonth: React.Dispatch<React.SetStateAction<Date>>;
  daysWithSlots?: number[];
  getOpenDays?: (startDate: Date, endDate: Date) => Promise<number[]>;
  canSelectPastDays?: boolean;
  showBusyDaysIndicator?: boolean;
}

const MonthlyCalendar = ({
  selectedDate,
  setSelectedDate,
  firstDayOfMonth,
  setFirstDayOfMonth,
  daysWithSlots = monthDays,
  getOpenDays,
  canSelectPastDays,
  showBusyDaysIndicator,
}: Props) => {
  const [openDays, setOpenDays] = useState<number[]>(daysWithSlots);
  const [busyDays, setBusyDays] = useState<number[]>([]);
  const prefixDays = firstDayOfMonth.getUTCDay();
  const lastDayOfMonth = getLastDayOfMonth(firstDayOfMonth);

  useEffect(() => {
    getOpenDays ? setDays() : setOpenDays(daysWithSlots);
  }, [daysWithSlots, firstDayOfMonth]);

  useEffect(() => {
    showBusyDaysIndicator && calcBusyDays();
  }, [daysWithSlots, showBusyDaysIndicator, firstDayOfMonth]);

  const setDays = async () => {
    if (!getOpenDays) return;

    const days = await getOpenDays(
      firstDayOfMonth.getTime() < new Date().getTime()
        ? new Date()
        : firstDayOfMonth,
      lastDayOfMonth,
    );
    setOpenDays(days);
  };

  const calcBusyDays = async () => {
    if (!showBusyDaysIndicator) return;

    const days = await getBusyDays(firstDayOfMonth, lastDayOfMonth);
    setBusyDays(days);
  };

  const daysToRender =
    prefixDays + lastDayOfMonth.getUTCDate() + 6 - lastDayOfMonth.getUTCDay();
  const firstDayToRender = new Date(
    new Date(firstDayOfMonth).setUTCDate(-1 * prefixDays + 1),
  );
  const title = [
    fullMonthNames[firstDayOfMonth.getMonth()],
    firstDayOfMonth.getFullYear(),
  ].join(" ");

  const onChangeMonth = (addMonth: number) => () => {
    const nextMonth = changeMonth(firstDayOfMonth, addMonth);
    setFirstDayOfMonth(nextMonth);
  };

  const onChooseDay = (date: Date, isAvailable: boolean) => () => {
    if (!isAvailable) return;

    setSelectedDate(date);
  };

  const BackPrevButton = ({ next = false }: { next?: boolean }) => (
    <Pressable
      onPress={onChangeMonth(next ? 1 : -1)}
      className={clsx("p-3", next && "rotate-180")}
    >
      <BackIcon color={colors.textPrimary} />
    </Pressable>
  );

  return (
    <View>
      <View className={"flex flex-row justify-between items-center p-2"}>
        <BackPrevButton />
        <Text text={title} semiBold />
        <BackPrevButton next />
      </View>
      <FlatList
        className={"w-full"}
        data={shortDaysHeb}
        numColumns={7}
        renderItem={({ item }) => (
          <ScrollView
            contentContainerStyle={{
              justifyContent: "space-between",
            }}
            className={"p-1 w-full flex flex-row"}
          >
            <Text
              text={item}
              color={PRIMARY}
              semiBold
              center
              className={"px-3 py-1"}
            />
          </ScrollView>
        )}
      />
      <View className={"w-full h-0.5 bg-gray"} />
      <FlatList
        numColumns={7}
        data={[...Array(daysToRender)]}
        renderItem={({ index }) => {
          const dayDate = addDaysToDate(firstDayToRender, index);
          const dayNotPassed = canSelectPastDays ?? hasNotPassed(dayDate);
          const isSelected =
            !!selectedDate && areSameDate(selectedDate, dayDate);
          const isToday = areSameDate(new Date(), dayDate);
          const inThisMonth =
            firstDayOfMonth.getUTCMonth() === dayDate.getUTCMonth();
          const isAvailable =
            inThisMonth && dayNotPassed && openDays.includes(dayDate.getDate());
          const isBusy = inThisMonth && busyDays.includes(dayDate.getDate());
          const dayColor = isToday
            ? isSelected
              ? WHITE
              : PRIMARY
            : isSelected
            ? WHITE
            : isAvailable
            ? DEFAULT
            : SECONDARY;

          return (
            <ScrollView className={"p-1"}>
              <Pressable
                key={`day-${index}`}
                className={clsx(
                  "rounded-full h-8 w-8 flex gap-0 items-center justify-center",
                  isSelected && "bg-primary",
                )}
                onPress={onChooseDay(dayDate, isAvailable)}
              >
                <Text
                  text={dayDate.getUTCDate().toString()}
                  color={dayColor}
                  semiBold
                  center
                  className={""}
                />
                {isBusy && (
                  <View
                    className={clsx(
                      "w-1 h-1 rounded-full",
                      isSelected ? "bg-gray" : "bg-primary",
                    )}
                  />
                )}
              </Pressable>
            </ScrollView>
          );
        }}
      />
    </View>
  );
};

export default MonthlyCalendar;
