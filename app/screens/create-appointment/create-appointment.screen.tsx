import { useEffect, useState, useMemo, useCallback } from "react";
import { View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { useAppointmentsStore } from "@/store/appointments.store";
import { EEventStatus, IAppointmentRequest, ISchedule, IService } from "@/shared/types";
import {
  addServiceTime,
  filterAvailableSlots,
  getAppointmentRequest,
  getMonthSchedule,
  getOpenDays,
  getPostAppointmentRequest,
} from "@/utils/helpers/event-helpers";
import patchAppointment from "@/utils/api/appointments/patch-appointment";
import postAppointment from "@/utils/api/appointments/post-appointment";
import getServices from "@/utils/api/services/get-services";
import SingleWheelDrawer from "@/styles/single-wheel-drawer.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import InputField from "@/styles/input-fields/input-field.component";
import SearchClientDrawer from "@/components/clients/search-client-drawer.component";
import ServiceSelectionDrawer from "@/components/create-appointment/service-selection-drawer.component";
import DrawerFieldWithArrow from "@/styles/input-fields/drawer-field-with-arrow.component";
import ChooseDateButton from "@/styles/buttons/choose-date-button.component";
import { RootStackParamList } from "@/app/app";
import {
  convertToUserTimezone,
  formatTimeFromISOString,
  getFirstDayOfMonth,
  getLastDayOfMonth,
} from "@/utils/helpers/date-helpers";
import { ETextColor, Text } from "@/styles/text.component";
import DrawerField from "@/styles/input-fields/drawer-field.component";
import constants from "./constants";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";

const {
  createApointmentTitle,
  editAppointmentTitle,
  addAppointmentTitle,
  updateAppointmentTitle,
  fromHourTitle,
  toHourTitle,
  noTimePlaceholder,
  commentTitle,
  commentPlaceholder,
  serviceTitle,
  servicePlaceholder,
  userTitle,
  userPlaceholder,
  noHoursError,
} = constants;

const CreateAppointment = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "CreateAppointment">>();
  const params = route.params;
  const event = params?.event;
  const date = params?.date;
  const onBack = params?.onBack;
  const startHour = params?.startHour;
  const contact = params?.contact;

  const { fetchSchedule, selectedDate: calendarSelectedDate } = useAppointmentsStore();
  const [request, setRequest] = useState<IAppointmentRequest>({
    selectedDate: date ?? calendarSelectedDate ?? new Date(),
  });
  const [availableDays, setAvailableDays] = useState<ISchedule[]>();
  const [slotSelectionDrawerOpen, setSlotSelectionDrawerOpen] = useState(false);
  const [serviceSelectionDrawerOpen, setServiceSelectionDrawerOpen] =
    useState(false);
  const [userSelectionDrawerOpen, setUserSelectionDrawerOpen] = useState(false);
  const [saveButtonLoading, setSaveButtonLoading] = useState(false);
  const [services, setServices] = useState<IService[]>();

  const {
    selectedDate,
    selectedStartHour,
    endTime,
    selectedService,
    note,
    selectedUser,
  } = request;

  useEffect(() => {
    if (event) {
      const requestFromEvent = getAppointmentRequest(event);
      requestFromEvent && setRequest(requestFromEvent);
    }
  }, [event]);

  useEffect(() => {
    return () => {
      onBack?.();
    };
  }, []);

  useEffect(() => {
    // Only set date when creating a new appointment (not editing)
    // Use date from params if provided, otherwise use calendar's selected date, otherwise use today
    if (!event) {
      const dateToUse = date ?? calendarSelectedDate ?? new Date();
      updateRequest("selectedDate")(dateToUse);
    }
  }, [date, calendarSelectedDate, event]);

  useEffect(() => {
    contact && updateRequest("selectedUser")(contact);
  }, [contact]);

  useEffect(() => {
    getServices().then(setServices);
  }, []);

  useEffect(() => {
    // Pre-select the first service when creating a new appointment (not editing)
    if (services && services.length > 0 && !selectedService && !event) {
      updateRequest("selectedService")(services[0]);
    }
  }, [services, selectedService, event]);

  useEffect(() => {
    const newEndTime =
      selectedStartHour && selectedService
        ? addServiceTime(selectedStartHour.label, selectedService.time)
        : undefined;

    updateRequest("endTime")(newEndTime);
  }, [selectedStartHour, selectedService]);

  useEffect(() => {
    const firstDayOfMonth = getFirstDayOfMonth(selectedDate);
    const startTime =
      firstDayOfMonth.getTime() < new Date().getTime()
        ? new Date()
        : firstDayOfMonth;
    const endTime = getLastDayOfMonth(firstDayOfMonth);

    getMonthSchedule(startTime, endTime).then(setAvailableDays);
  }, [selectedDate]);

  const slots = useMemo(() => {
    const now = new Date();

    return availableDays
      ?.find((item) => item.day === selectedDate.getDate())
      ?.slots?.filter((item) => {
        const slotStartTime = new Date(convertToUserTimezone(item.start_time));

        return (
          slotStartTime > now &&
          (item.status === EEventStatus.VACANT ||
            (item.appointment?.id &&
              item.appointment?.id === event?.appointment?.id))
        );
      });
  }, [availableDays, selectedDate, event]);

  const hourSelectionItems = useMemo(() => {
    const items = slots?.map((slot) => {
      return {
        label: formatTimeFromISOString(slot.start_time),
        value: slot.id,
      };
    });

    return items
      ? filterAvailableSlots(items, selectedService?.time)
      : undefined;
  }, [slots, selectedService]);

  useEffect(() => {
    setSelectedStartHour();
  }, [startHour, hourSelectionItems]);

  const setSelectedStartHour = useCallback(() => {
    if (!hourSelectionItems) return;

    const selectedHourOption = hourSelectionItems?.find((option) => {
      if (selectedStartHour) {
        return option.label === selectedStartHour.label;
      } else {
        return startHour ? option.label === startHour : false;
      }
    });

    if (selectedStartHour?.value !== selectedHourOption?.value) {
      updateRequest("selectedStartHour")(selectedHourOption);
    }
  }, [startHour, hourSelectionItems, selectedStartHour]);

  const openSlotSelectionDrawer = () => setSlotSelectionDrawerOpen(true);
  const closeSlotSelectionDrawer = () => setSlotSelectionDrawerOpen(false);

  const openServiceSelectionDrawer = () => setServiceSelectionDrawerOpen(true);
  const closeServiceSelectionDrawer = () =>
    setServiceSelectionDrawerOpen(false);
  const openUserSelectionDrawer = () => setUserSelectionDrawerOpen(true);
  const closeUserSelectionDrawer = () => setUserSelectionDrawerOpen(false);

  const handleBack = () => {
    onBack?.();
    navigation.goBack();
  };

  const onSave = async () => {
    try {
      setSaveButtonLoading(true);
      const postAppointmentRequest = getPostAppointmentRequest(request);
      const appointmentId = event?.appointment?.id;
      if (appointmentId) {
        await patchAppointment(appointmentId, postAppointmentRequest);
      } else {
        await postAppointment(postAppointmentRequest);
      }
      await fetchSchedule();
      handleBack();
    } catch (error) {
    } finally {
      setSaveButtonLoading(false);
    }
  };

  const updateRequest = (field: string) => (value: any) => {
    setRequest((prevRequest) => ({
      ...prevRequest,
      [field]: value,
    }));
  };

  const isSelectHourDisabled = !!availableDays && !hourSelectionItems?.length;
  const isSubmitDisabled =
    isSelectHourDisabled ||
    !selectedService ||
    !selectedStartHour ||
    !selectedUser ||
    !endTime;

  return (
    <ScreenWithBackWrapper
      title={event ? editAppointmentTitle : createApointmentTitle}
      onBack={handleBack}
    >
      <View className={"px-4 justify-between gap-10"}>
        <View className={"gap-8"}>
          <View className={"gap-2"}>
            <ChooseDateButton
              selectedDate={selectedDate}
              setSelectedDate={updateRequest("selectedDate")}
              isFullDate
              getOpenDays={getOpenDays}
            />
            {isSelectHourDisabled && (
              <Text text={noHoursError} color={ETextColor.DANGER} />
            )}
          </View>
          <DrawerFieldWithArrow
            label={userTitle}
            placeholder={userPlaceholder}
            onChange={openUserSelectionDrawer}
            value={selectedUser?.name ?? selectedUser?.user.name ?? ""}
          />
          <DrawerFieldWithArrow
            label={serviceTitle}
            placeholder={servicePlaceholder}
            onChange={openServiceSelectionDrawer}
            value={selectedService?.name ?? ""}
          />
          <View className={"flex-row gap-4"}>
            <DrawerFieldWithArrow
              label={fromHourTitle}
              placeholder={noTimePlaceholder}
              onChange={openSlotSelectionDrawer}
              value={selectedStartHour?.label ?? ""}
              disabled={isSelectHourDisabled}
              rowField
            />
            <DrawerField
              label={toHourTitle}
              value={endTime}
              disabled
              rowField
              placeholder={noTimePlaceholder}
            />
          </View>
          <InputField
            label={commentTitle}
            placeholder={commentPlaceholder}
            onChange={updateRequest("note")}
            value={note ?? ""}
            multiline
          />
        </View>
        <Button
          label={event ? updateAppointmentTitle : addAppointmentTitle}
          onPress={onSave}
          type={EButtonType.PRIMARY}
          loading={saveButtonLoading}
          disabled={isSubmitDisabled}
        />
        <SingleWheelDrawer
          open={slotSelectionDrawerOpen}
          onClose={closeSlotSelectionDrawer}
          items={hourSelectionItems}
          selectedItem={selectedStartHour}
          setSelectedItem={updateRequest("selectedStartHour")}
        />
        <ServiceSelectionDrawer
          open={serviceSelectionDrawerOpen}
          onClose={closeServiceSelectionDrawer}
          selectedService={selectedService}
          setSelectedService={updateRequest("selectedService")}
          services={services}
        />
        <SearchClientDrawer
          open={userSelectionDrawerOpen}
          onClose={closeUserSelectionDrawer}
          onSelectClient={updateRequest("selectedUser")}
        />
      </View>
    </ScreenWithBackWrapper>
  );
};

export default CreateAppointment;
