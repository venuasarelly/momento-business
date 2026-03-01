import { useEffect, useMemo, useRef, useState } from "react";
import { ScrollView, View, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import clsx from "clsx";
import { Text } from "@/styles/text.component";
import MenuDrawer from "@/styles/menu-drawer.components";
import {
  callPhone,
  HOUR_HEIGHT,
  mergeSlots,
} from "@/utils/helpers/event-helpers";
import { formatTimes } from "@/utils/helpers/date-helpers";
import deleteAppointment from "@/utils/api/appointments/delete-appointment";
import patchAvailability from "@/utils/api/availability/patch-availibility";
import { useAppointmentsStore } from "@/store/appointments.store";
import sharedConstants from "@/shared/constants";
import { EAvailibilityAction, IAppointment, ITimeSlot } from "@/shared/types";
import routes from "@/shared/routes";
import { RootStackParamList } from "@/app/app";
import CalendarEvent from "./calendar-event.component";
import constants from "./calendar-page.constants";
import NotesModal from "./notes-modal.components";
import { useContactsStore } from "@/store/contacts.store";
import DeleteAppointmentModal from "@/app/screens/clients/delete-appointment-modal.component";

const {
  hours,
  halfHourSlots,
  appointmentMenuTitle,
  appointmentMenuOptions,
  breakMenuOptions,
} = constants;
const { breakTitle } = sharedConstants;

interface Props {
  slots?: ITimeSlot[];
  hour?: number;
}

const DailyPreview = ({ slots = [], hour }: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const scrollViewRef = useRef<ScrollView>(null);
  const mergedEvents = useMemo(() => mergeSlots(slots), [slots]);
  const [selectedPreviewNotesAppointment, setSelectedPreviewNotesAppointment] =
    useState<IAppointment>();
  const [selectedEventMenu, setSelectedEventMenu] = useState<{
    event: ITimeSlot;
    isSmall: boolean;
  }>();
  const [eventToEdit, setEventToEdit] = useState<ITimeSlot>();
  const [selectedSlot, setSelectedSlot] = useState<string>();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [appointmentToDelete, setAppointmentToDelete] = useState<number | null>(null);
  const { selectedDate, fetchSchedule } = useAppointmentsStore();
  const { fetchContacts } = useContactsStore();

  useEffect(() => {
    const targetHour = hour ?? new Date().getHours();
    const offset = (targetHour - 1) * HOUR_HEIGHT;

    requestAnimationFrame(() => {
      scrollViewRef.current?.scrollTo({ y: offset, animated: false });
    });
  }, [hour]);

  useEffect(() => {
    if (!!selectedSlot || !!eventToEdit?.appointment) {
      navigation.navigate(routes.createAppointment, {
        event: eventToEdit,
        date: selectedDate,
        startHour: selectedSlot,
        onBack: onCloseCreateAppointmentModal,
      });
    }
  }, [selectedSlot, eventToEdit]);

  useEffect(() => {
    if (!!eventToEdit?.break_id && !eventToEdit.appointment) {
      navigation.navigate(routes.availabilityActions, {
        onBack: onCloseAvailabilityActionsModal,
        date: eventToEdit?.start_time
          ? new Date(eventToEdit.start_time)
          : undefined,
      });
    }
  }, [eventToEdit]);

  const handleSlotPress = (slotLabel: string) => {
    setSelectedSlot(slotLabel);
  };

  const onCloseCreateAppointmentModal = () => {
    setSelectedSlot(undefined);
    setEventToEdit(undefined);
  };

  const onCloseAvailabilityActionsModal = () => {
    setEventToEdit(undefined);
  };

  const onCloseEventMenu = () => setSelectedEventMenu(undefined);

  const onEditPress = () => {
    onCloseEventMenu();
    setEventToEdit(selectedEventMenu?.event);
  };

  const onMessagePress = () => {
    if (selectedEventMenu?.event.appointment) {
      onCloseEventMenu();
      navigation.navigate(routes.sendPromotions, {
        userIds: [selectedEventMenu.event.appointment.contact.user.id],
        onSubmit: fetchContacts,
      });
    }
  };

  const onDeleteAppointmentPress = () => {
    const appointmentid = selectedEventMenu?.event?.appointment?.id;
    console.log("onDeleteAppointmentPress called with appointmentid:", appointmentid);
    if (appointmentid) {
      setAppointmentToDelete(appointmentid);
      onCloseEventMenu();
      setShowDeleteModal(true);
    }
  };

  const handleConfirmDelete = async (cancelReason?: string) => {
    console.log("handleConfirmDelete called with:", { appointmentToDelete, cancelReason });
    if (appointmentToDelete) {
      try {
        console.log("Deleting appointment:", appointmentToDelete);
        await deleteAppointment(appointmentToDelete, cancelReason);
        console.log("Appointment deleted successfully");
        await fetchSchedule();
        console.log("Schedule refreshed");
        setAppointmentToDelete(null);
      } catch (error) {
        console.error("Error deleting appointment:", error);
        throw error; // Re-throw to handle in modal
      }
    } else {
      console.log("No appointment to delete");
    }
  };

  const appointmentDetails = useMemo(() => {
    const appointment = selectedEventMenu?.event?.appointment;
    if (!appointment) return "";
    
    const clientName = appointment.contact?.name || appointment.contact?.user?.name || "לקוח";
    const serviceName = appointment.service?.name || "שירות";
    const date = new Date(appointment.start_time).toLocaleDateString("he-IL", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
    const time = formatTimes(appointment.start_time, appointment.end_time);
    
    return `${serviceName} עם ${clientName} - ${date} בשעה ${time}`;
  }, [selectedEventMenu]);

  const onDeleteBreakPress = async () => {
    const breakid = selectedEventMenu?.event?.break_id;
    if (breakid) {
      await patchAvailability(EAvailibilityAction.DISABLE_BREAK, [
        { id: breakid },
      ]);
      await fetchSchedule();
    }
    onCloseEventMenu();
  };

  const onNotesPress = () => {
    const appointment = selectedEventMenu?.event?.appointment;
    if (appointment) {
      onCloseEventMenu();
      setTimeout(() => {
        setSelectedPreviewNotesAppointment(appointment);
      }, 100);
    }
  };

  const onPhonePress = () => {
    const phone = selectedEventMenu?.event?.appointment?.contact.user.phone;
    phone && callPhone(phone);
  };

  const appointmentMenuDrawerTitle = useMemo(() => {
    return selectedEventMenu?.event?.appointment
      ? appointmentMenuTitle(
          selectedEventMenu.event.appointment.service.name,
          selectedEventMenu.event.appointment.contact.name,
        )
      : selectedEventMenu?.event?.break_id
      ? selectedEventMenu.event.break_note || breakTitle
      : undefined;
  }, [selectedEventMenu]);

  const appointmentMenuDrawerItems = useMemo(() => {
    if (!selectedEventMenu) return [];

    return selectedEventMenu.event.appointment
      ? appointmentMenuOptions(
          onEditPress,
          selectedEventMenu.isSmall ? onPhonePress : undefined,
          selectedEventMenu.isSmall ? onNotesPress : undefined,
          onMessagePress,
          onDeleteAppointmentPress,
        )
      : selectedEventMenu.event.break_id
      ? breakMenuOptions(onEditPress, onDeleteBreakPress)
      : [];
  }, [selectedEventMenu]);

  return (
    <ScrollView ref={scrollViewRef} showsVerticalScrollIndicator={false}>
      <View className={"flex-row"}>
        <View className={"w-14"}>
          {hours.map((hour) => (
            <Text key={hour} text={hour} semiBold size={"text-xs h-[189px]"} />
          ))}
        </View>
        <View className={"flex-1 gap-[10px] relative pb-32"}>
          {halfHourSlots.map((slot) => (
            <TouchableOpacity
              key={slot.label}
              onPress={() => handleSlotPress(slot.label)}
              className={clsx(
                "h-[88px] rounded-lg",
                selectedSlot === slot.label
                  ? "border-2 border-primary bg-primary opacity-20"
                  : "bg-grayBackground opacity-50",
              )}
            />
          ))}
          {mergedEvents.map((event) => (
            <CalendarEvent
              key={event.id}
              showUnseenEvent={!selectedPreviewNotesAppointment}
              event={event}
              setSelectedPreviewNotesAppointment={
                setSelectedPreviewNotesAppointment
              }
              setSelectedEventMenu={setSelectedEventMenu}
            />
          ))}
        </View>
      </View>
      <NotesModal
        selectedPreviewNotesAppointment={selectedPreviewNotesAppointment}
        setSelectedPreviewNotesAppointment={setSelectedPreviewNotesAppointment}
      />
      <MenuDrawer
        isOpen={!!selectedEventMenu}
        onClose={onCloseEventMenu}
        title={appointmentMenuDrawerTitle}
        items={appointmentMenuDrawerItems}
      />
      <DeleteAppointmentModal
        visible={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setAppointmentToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        appointmentDetails={appointmentDetails}
      />
    </ScrollView>
  );
};

export default DailyPreview;
