import { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  SafeAreaView,
  ScrollView,
  View,
  Platform,
} from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import ChooseDateButton from "@/styles/buttons/choose-date-button.component";
import Button from "@/styles/buttons/button.component";
import { Text, Title } from "@/styles/text.component";
import {
  formatHebrewDate,
  getFirstDayOfMonth,
  getHebrewDayName,
} from "@/utils/helpers/date-helpers";
import { useAppointmentsStore } from "@/store/appointments.store";
import DailyPreview from "./daily-preview.components";
import { RootStackParamList } from "@/app/app";
import FilterTag, { IFilterData } from "@/styles/filters/filter-tag.component";
import constants from "./calendar-page.constants";
import { IItem } from "@/shared/types";
import MonthlyCalendar from "@/styles/monthly-calendar.component";

const { width } = Dimensions.get("window");
const SCREEN_PADDING = 16 * 2;
const SCREEN_WIDTH = Math.floor(width - SCREEN_PADDING);
const isIos = Platform.OS === "ios";

const { previewSwitchTags } = constants;
const dayTab = previewSwitchTags[0];

const CalendarPage = () => {
  const route = useRoute<RouteProp<RootStackParamList, "Calendar">>();
  const { timestamp } = route.params || {};
  const { selectedDate, schedule, fetchSchedule, setSelectedDate } =
    useAppointmentsStore();
  const [selectedPreviewTag, setSelectedPreviewTag] = useState(dayTab);
  const [firstDayOfMonth, setFirstDayOfMonth] = useState(
    getFirstDayOfMonth(selectedDate),
  );

  useEffect(() => {
    setFirstDayOfMonth(getFirstDayOfMonth(selectedDate));
  }, [selectedDate]);

  const scrollViewRef = useRef<ScrollView>(null);

  const localDateObj = timestamp ? new Date(timestamp * 1000) : selectedDate;
  const localHour = localDateObj?.getHours();

  useEffect(() => {
    localDateObj && setSelectedDate(localDateObj);
  }, [timestamp]);

  useEffect(() => {
    fetchSchedule();
  }, [selectedDate]);

  useEffect(() => {
    if (isIos) {
      setTimeout(() => {
        scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: false });
      }, 50);
    }
  }, []);

  const handleScrollEnd = (event: any) => {
    if (!isIos) return;

    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);

    if (index === 0) {
      setSelectedDate(
        new Date(selectedDate.setDate(selectedDate.getDate() + 1)),
      );
    } else if (index === 2) {
      setSelectedDate(
        new Date(selectedDate.setDate(selectedDate.getDate() - 1)),
      );
    }

    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ x: SCREEN_WIDTH, animated: false });
    }, 50);
  };

  const onPreviewSwitch = (tag?: IFilterData) => {
    tag && setSelectedPreviewTag(tag as IItem);
  };

  const onNowPress = () => {
    const today = new Date();
    setSelectedDate(today);
    // Force refresh schedule for today
    fetchSchedule();
    // The localHour will be updated automatically when selectedDate changes
  };

  const isDayTab = selectedPreviewTag.id === dayTab.id;

  return (
    <View className={"flex-1 px-[16px]"}>
      <SafeAreaView className={"gap-4"}>
        <View className={"flex-row items-center justify-between pt-6"}>
          <Title text={getHebrewDayName(selectedDate)} className={"text-5xl"} />
          <View
            className={
              "flex-row items-center justify-center gap-1 bg-grayBackground p-1 rounded-full"
            }
          >
            {previewSwitchTags.map((tag) => (
              <FilterTag
                {...tag}
                isSelected={selectedPreviewTag.id === tag.id}
                onPress={onPreviewSwitch}
                key={tag.id}
                bgColor={"bg-transparent"}
              />
            ))}
          </View>
        </View>
        <View className={"pb-4"}>
          {isDayTab ? (
            <View className={"flex-row items-center justify-between"}>
          
              <ChooseDateButton
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                canSelectPastDays
                showBusyDaysIndicator
              />
                  <Button
                label="עכשיו"
                onPress={onNowPress}
                type="default"
                className="px-3 py-1"
                addButtonRowClasses={false}
              />
            </View>
          ) : (
            <View className={"gap-2"}>
              <View className={"flex-row items-center justify-between"}>
                <Button
                  label="עכשיו"
                  onPress={onNowPress}
                  type="default"
                  className="px-3 py-1"
                  addButtonRowClasses={false}
                />
                <Text
                  text={formatHebrewDate(selectedDate)}
                  className={"py-1 px-3"}
                  semiBold
                />
              </View>
              <MonthlyCalendar
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                firstDayOfMonth={firstDayOfMonth}
                setFirstDayOfMonth={setFirstDayOfMonth}
                canSelectPastDays
                showBusyDaysIndicator
              />
            </View>
          )}
        </View>
      </SafeAreaView>
      {isIos ? (
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScrollEnd}
        >
          <View style={{ width: SCREEN_WIDTH }}>
            <DailyPreview slots={[]} />
          </View>
          <View style={{ width: SCREEN_WIDTH }}>
            <DailyPreview
              key={selectedDate.toISOString()}
              slots={schedule?.slots}
              hour={localHour}
            />
          </View>
          <View style={{ width: SCREEN_WIDTH }}>
            <DailyPreview slots={[]} />
          </View>
        </ScrollView>
      ) : (
        <DailyPreview slots={schedule?.slots} hour={localHour} />
      )}
    </View>
  );
};

export default CalendarPage;
