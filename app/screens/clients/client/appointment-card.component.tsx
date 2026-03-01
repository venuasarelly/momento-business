import { useMemo, useState } from "react";
import { View } from "react-native";
import { Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";
import IconButton from "@/styles/buttons/icon-button.component";
import EditIcon from "@/assets/icons/edit-icon.svg";
import DeleteIcon from "@/assets/icons/delete-icon.svg";
import CalendeaIcon from "@/assets/icons/calendar-gray-icon.svg";
import ClockIcon from "@/assets/icons/clock-gray-icon.svg";
import { EAppointmentStatus, EEventStatus, IAppointment } from "@/shared/types";
import { formatTimes } from "@/utils/helpers/date-helpers";
import routes from "@/shared/routes";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "@/app/app";
import Tag from "@/styles/tag/tag.component";
import deleteAppointment from "@/utils/api/appointments/delete-appointment";
import { useAppointmentsStore } from "@/store/appointments.store";
import DeleteAppointmentModal from "../delete-appointment-modal.component";

const { CANCELLED, PENDING, CONFIRMED } = EAppointmentStatus;

interface Props {
  appointment: IAppointment;
  isUpcoming: boolean;
  refetchAppointments: () => void;
}

const AppointmentCard = ({
  appointment,
  isUpcoming,
  refetchAppointments,
}: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const { fetchSchedule } = useAppointmentsStore();
  const { status, id, service, contact } = appointment;
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const onEditAppointment = () => {
    const { end_time, start_time, id } = appointment;

    navigation.navigate(routes.createAppointment, {
      event: {
        id: id.toString(),
        end_time,
        start_time,
        appointment,
        status: EEventStatus.BOOKED,
      },
      date: new Date(start_time),
      onBack: refetchAppointments,
    });
  };

  const onDeleteAppointment = () => {
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async (cancelReason?: string) => {
    try {
      await deleteAppointment(id, cancelReason);
      await fetchSchedule();
      refetchAppointments();
    } catch (error) {
      console.error("Error deleting appointment:", error);
      throw error; // Re-throw to handle in modal
    }
  };

  const appointmentDetails = useMemo(() => {
    const clientName = contact?.name || contact?.user?.name || "לקוח";
    const serviceName = service?.name || "שירות";
    const date = new Date(appointment.start_time).toLocaleDateString("he-IL", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
    const time = formatTimes(appointment.start_time, appointment.end_time);
    
    return `${serviceName} עם ${clientName} - ${date} בשעה ${time}`;
  }, [appointment, contact, service]);

  const appointmentDate = useMemo(
    () =>
      new Date(appointment.start_time)
        .toLocaleDateString("IL", {
          day: "numeric",
          month: "numeric",
          year: "numeric",
        })
        .replace(/\//g, "."),
    [appointment],
  );

  const timeRange = useMemo(
    () => formatTimes(appointment.start_time, appointment.end_time),
    [appointment],
  );

  const isPending = status === PENDING;
  const isCancelled = status === CANCELLED;
  const isConfirmed = status === CONFIRMED;

  return (
    <>
      <View
        className={"gap-1 bg-white rounded-lg py-3 px-1.5"}
        style={shadows.shadowSm}
      >
        <View className={"flex-row w-full justify-between items-start"}>
          <View className={"flex-row gap-2 h-full"}>
            <View className={"h-full w-1 rounded-full bg-primary"} />
            <View className={"gap-2"}>
              <Text text={appointment.service.name} bold size={"text-[18px]"} />
              <View className={"gap-2"}>
                <View className={"flex-row gap-1 items-center"}>
                  <CalendeaIcon />
                  <Text text={appointmentDate} size={"text-xs"} />
                </View>
                <View className={"flex-row gap-1 items-center"}>
                  <ClockIcon />
                  <Text text={timeRange} size={"text-xs"} />
                </View>
              </View>
            </View>
          </View>
          {isUpcoming &&
            (isConfirmed ? (
              <View className={"flex-row gap-2"}>
                <IconButton onPress={onEditAppointment} Icon={EditIcon} />
                <IconButton onPress={onDeleteAppointment} Icon={DeleteIcon} color="#FF6B35" />
              </View>
            ) : isCancelled ? (
              <Tag
                className={"border-1 border self-start !border-cancelled"}
                bg={"bg-cancelledBg"}
              >
                <Text text={"בוטל"} className={"!text-cancelled"} />
              </Tag>
            ) : isPending ? (
              <Tag
                className={"border-1 border self-start !border-pending"}
                bg={"bg-pendingBg"}
              >
                <Text text={"ממתין לאישור"} className={"!text-pending"} />
              </Tag>
            ) : null)}
        </View>
      </View>
      
      <DeleteAppointmentModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        appointmentDetails={appointmentDetails}
      />
    </>
  );
};

export default AppointmentCard;
