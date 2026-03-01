import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import sharedConstants from "@/shared/constants";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import ChooseDateButton from "@/styles/buttons/choose-date-button.component";
import { ETextColor, Text } from "@/styles/text.component";
import SwitchButton from "@/styles/buttons/switch-button.component";
import FilterTag, { IFilterData } from "@/styles/filters/filter-tag.component";
import { EAvailibilityAction, IAvailabilityTime, IItem } from "@/shared/types";
import { IAvailabilityActionRequest } from "@/shared/requests";
import { formatDateToISO } from "@/utils/helpers/date-helpers";
import patchAvailability from "@/utils/api/availability/patch-availibility";
import getAvailabilityDay from "@/utils/api/availability/get-availability-day";
import {
  getAvailabilityActionsArrays,
  getIsAvailabilitySubmitDisabledData,
} from "@/utils/helpers/event-helpers";
import { useAppointmentsStore } from "@/store/appointments.store";
import TimeRanges from "@/components/time-ranges/time-ranges.component";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "@/app/app";
import constants from "./constants";
import PopupModal from "@/styles/modals/popup-modal.component";

const { title, closeAllDayTitle, closeAllDayWarningMessage, tabSwitchTags } = constants;
const { add, requestFailed } = sharedConstants;
const { DEFAULT, SECONDARY, DANGER } = ETextColor;
const { DISABLE_DAY } = EAvailibilityAction;
const availabilitySlotsTab = tabSwitchTags[0];

const AvailabilityActions = () => {
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<RootStackParamList, "AvailabilityActions">>();
  const params = route.params;
  const date = params?.date;
  const onBack = params?.onBack;

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [saveButtonLoading, setSaveButtonLoading] = useState(false);
  const [showErrorMassege, setShowErrorMassege] = useState(false);
  const [selectedTab, setSelectedTab] = useState(availabilitySlotsTab);
  const [disableDayRequests, setDisableDayRequests] = useState<
    IAvailabilityActionRequest[]
  >([]);
  const [availabilitySlots, setAvailabilitySlots] = useState<
    IAvailabilityTime[]
  >([]);
  const [breaks, setbreaks] = useState<IAvailabilityTime[]>([]);
  const [showCloseDayWarning, setShowCloseDayWarning] = useState(false);
  const { fetchSchedule } = useAppointmentsStore();

  useEffect(() => {
    fetchAvailabilityDay();
  }, [selectedDate]);

  useEffect(() => {
    if (date) {
      setSelectedDate(date);
      setSelectedTab(tabSwitchTags[1]);
    }
  }, [date]);

  useEffect(() => {
    if (!disableDayRequests.length) {
      if (!availabilitySlots.length) {
        setAvailabilitySlots([{ end: "", start: "" }]);
      }
      if (!breaks.length) {
        setbreaks([{ end: "", start: "" }]);
      }
    }
  }, [disableDayRequests]);

  useEffect(() => {
    return () => {
      onBack?.();
    };
  }, []);

  const fetchAvailabilityDay = async () => {
    const availabilityDay = await getAvailabilityDay(
      formatDateToISO(selectedDate),
    );

    setAvailabilitySlots(availabilityDay.availability);
    if (availabilityDay.availability.length) {
      setDisableDayRequests([]);
    } else {
      setDisableDayRequests([{ date: formatDateToISO(selectedDate) }]);
    }
    setbreaks(availabilityDay.break);
  };

  const onSave = async () => {
    try {
      setSaveButtonLoading(true);

      if (disableDayRequests.length) {
        await patchAvailability(DISABLE_DAY, disableDayRequests);
      } else {
        const availabilityActionsArray = getAvailabilityActionsArrays(
          availabilitySlots,
          breaks,
          selectedDate,
        );

        await Promise.all(
          availabilityActionsArray.map((actionsData) =>
            patchAvailability(actionsData.action, actionsData.data),
          ),
        );
      }
      await fetchSchedule();
      handleBack();
    } catch (error) {
      setShowErrorMassege(true);
    } finally {
      setSaveButtonLoading(false);
    }
  };

  const onDisableSwitchChange = (value: boolean) => {
    if (value && !isDayDisabled) {
      // Show warning when turning ON the switch
      setShowCloseDayWarning(true);
    } else {
      // Turn OFF the switch directly
      const newRequest = value ? [{ date: formatDateToISO(selectedDate) }] : [];
      setDisableDayRequests(newRequest);
    }
  };

  const handleCloseDayWarningConfirm = () => {
    setShowCloseDayWarning(false);
    const newRequest = [{ date: formatDateToISO(selectedDate) }];
    setDisableDayRequests(newRequest);
  };

  const onPreviewSwitch = (tag?: IFilterData) => {
    tag && setSelectedTab(tag as IItem);
  };

  const handleBack = () => {
    onBack?.();
    navigation.goBack();
  };

  const isDayDisabled = useMemo(
    () => !!disableDayRequests?.length,
    [disableDayRequests],
  );

  const isAvailabilitySlotsTab = useMemo(
    () => selectedTab.id === availabilitySlotsTab.id,
    [selectedTab],
  );

  const { disabled, message } = useMemo(
    () =>
      getIsAvailabilitySubmitDisabledData(
        availabilitySlots,
        breaks,
        disableDayRequests,
      ),
    [availabilitySlots, breaks, disableDayRequests],
  );

  return (
    <ScreenWithBackWrapper title={title} onBack={handleBack}>
      <View className={"px-4 gap-6"}>
        <ChooseDateButton
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          isFullDate
        />
        <View className={"flex-row items-center gap-2"}>
          <SwitchButton
            value={isDayDisabled}
            onValueChange={onDisableSwitchChange}
          />
          <Text
            text={closeAllDayTitle}
            bold={isDayDisabled}
            color={isDayDisabled ? DEFAULT : SECONDARY}
          />
        </View>
        <View className={"flex-row items-center justify-between"}>
          {tabSwitchTags.map((tag) => (
            <FilterTag
              {...tag}
              key={tag.id}
              isSelected={selectedTab.id === tag.id}
              onPress={onPreviewSwitch}
              className={"py-2"}
              containerClassName={"w-[48%]"}
              unselectedClassName={"border-2 border-gray"}
              addShadow={false}
              disabled={isDayDisabled}
            />
          ))}
        </View>
        <View className={"max-h-[320px] flex-shrink"}>
          {!isDayDisabled &&
            (isAvailabilitySlotsTab ? (
              <TimeRanges
                data={availabilitySlots}
                onUpdate={setAvailabilitySlots}
                className={"h-full"}
              />
            ) : (
              <TimeRanges
                data={breaks}
                onUpdate={setbreaks}
                showNote
                className={"h-full"}
              />
            ))}
        </View>
        <View className={"mt-24 gap-6"}>
          {message && (
            <Text text={message} className={"text-center"} color={DANGER} />
          )}
          <Button
            label={add}
            onPress={onSave}
            type={EButtonType.PRIMARY}
            loading={saveButtonLoading}
            disabled={disabled}
          />
          {showErrorMassege && (
            <Text
              text={requestFailed}
              className={"text-center"}
              color={DANGER}
            />
          )}
        </View>
      </View>
      <PopupModal
        title={closeAllDayTitle}
        visible={showCloseDayWarning}
        onClose={() => setShowCloseDayWarning(false)}
      >
        <View className={"gap-6"}>
          <Text
            text={closeAllDayWarningMessage}
            center
            size={"text-lg"}
          />
          <Button
            label="אישור"
            onPress={handleCloseDayWarningConfirm}
            type={EButtonType.PRIMARY}
          />
        </View>
      </PopupModal>
    </ScreenWithBackWrapper>
  );
};

export default AvailabilityActions;
