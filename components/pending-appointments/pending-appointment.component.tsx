import { View } from "react-native";
import shadows from "@/styles/theme/shadows";
import { EEditAppointmentStatus, IAppointment } from "@/shared/types";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import Button from "@/styles/buttons/button.component";
import Avatar from "@/styles/avatar.component";
import {
  formatShortHebrewDate,
  formatTimes,
} from "@/utils/helpers/date-helpers";
import patchAppointment from "@/utils/api/appointments/patch-appointment";
import { useAppointmentsStore } from "@/store/appointments.store";
import CalendarAddIcon from "@/assets/icons/calendar-add-icon.svg";
import CalendeaIcon from "@/assets/icons/calendar-icon.svg";
import ClockIcon from "@/assets/icons/clock-icon.svg";
import CancelIcon from "@/assets/icons/cancel-icon.svg";
import ApproveIcon from "@/assets/icons/approve-icon.svg";
import constants from "./constants";
import TimeLeft from "./time-left.component";

const { glow, shadowLg } = shadows;
const { white } = colors;
const { newAppointmentTitle, approveTite, rejectTitle, appointmentInfo } =
  constants;
const { WHITE, PRIMARY } = ETextColor;
const { CANCELLED, CONFIRMED } = EEditAppointmentStatus;

interface Props {
  appointment: IAppointment;
  fetchAppointments: () => void;
}

const PendingAppointment = ({ appointment, fetchAppointments }: Props) => {
  const { fetchSchedule } = useAppointmentsStore();
  const { start_time, end_time, contact, service, id } = appointment;
  const { user, name } = contact ?? {};

  const onAction = (status: EEditAppointmentStatus) => async () => {
    await patchAppointment(id, { status });
    fetchAppointments();
    fetchSchedule();
  };

  return (
    <View className={"p-2.5 bg-opacityBlack rounded-2xl"} style={shadowLg}>
      <View
        className={
          "flex-row justify-between items-start w-full gap-2 pb-2 border-b-[1px] border-darkBorder"
        }
      >
        <View className={"flex-row gap-3 items-center"}>
          <CalendarAddIcon color={white} style={glow} />
          <View className={"gap-2"}>
            <Text text={newAppointmentTitle} bold color={WHITE} />
            <View className={"flex-row gap-1 items-center"}>
              <CalendeaIcon color={white} width={12} height={12} />
              <Text
                text={formatShortHebrewDate(new Date(start_time))}
                size={"text-xs"}
                color={WHITE}
              />
            </View>
            <View className={"flex-row gap-1 items-center"}>
              <ClockIcon color={white} width={12} height={12} />
              <Text
                text={formatTimes(start_time, end_time)}
                size={"text-xs"}
                color={WHITE}
              />
            </View>
            <View className={"flex-row items-center gap-1 max-w-36"}>
              <Avatar user={user} />
              {(name || user.name) && (
                <Text
                  text={appointmentInfo(name || user.name, service.name)}
                  size={"text-sm"}
                  color={PRIMARY}
                />
              )}
            </View>
          </View>
        </View>
        <TimeLeft
          startTime={start_time}
          fetchAppointments={fetchAppointments}
        />
      </View>
      <View
        className={"flex-row w-full items-center justify-between gap-2 pt-7"}
      >
        <Button
          label={approveTite}
          onPress={onAction(CONFIRMED)}
          addButtonRowClasses={false}
          className={"bg-white border-0 !rounded-3xl w-[45%]"}
          icon={<ApproveIcon />}
        />
        <Button
          label={rejectTitle}
          onPress={onAction(CANCELLED)}
          addButtonRowClasses={false}
          className={"bg-white border-0 !rounded-3xl w-[45%]"}
          icon={<CancelIcon />}
        />
      </View>
    </View>
  );
};

export default PendingAppointment;
