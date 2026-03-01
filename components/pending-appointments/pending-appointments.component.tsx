import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { ESessionTypes } from "@/shared/requests";
import { IAppointment } from "@/shared/types";
import getAppoitments from "@/utils/api/appointments/get-appointments";
import { getDiff, HOUR_MILLISECONDS } from "@/utils/helpers/date-helpers";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import CalendarAddIcon from "@/assets/icons/calendar-add-icon.svg";
import PendingAppointment from "./pending-appointment.component";
import { useLayoutStore } from "@/store/layout.store";
import { useUserStore } from "@/store/user.store";

const { glow, shadowMd, shadowSm } = shadows;
const { height } = Dimensions.get("window");

const PendingAppointments = () => {
  const { showPendingAppointments, setShowPendingAppointments } =
    useLayoutStore();
  const { fetchUnreadNotifications } = useUserStore();
  const [appointments, setAppointments] = useState<IAppointment[]>();
  const [closestAppointmentStartTime, setClosestAppointmentStartTime] =
    useState<string>();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchAppointments();

    const interval = setInterval(() => {
      fetchAppointments();
      fetchUnreadNotifications();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!closestAppointmentStartTime) return;

    const interval = setInterval(() => {
      const appointmentTime = new Date(closestAppointmentStartTime).getTime();
      const now = Date.now();

      const twoHoursBefore = appointmentTime - 2 * HOUR_MILLISECONDS;
      const oneHourBefore = appointmentTime - HOUR_MILLISECONDS;

      let p: number;

      if (now <= twoHoursBefore) {
        p = 1;
      } else if (now >= oneHourBefore) {
        p = 0;
      } else {
        p = (oneHourBefore - now) / HOUR_MILLISECONDS;
      }

      setProgress(p);
    }, 1000);

    return () => clearInterval(interval);
  }, [closestAppointmentStartTime]);

  const fetchAppointments = async () => {
    const appointments = await getAppoitments({
      sessions_type: ESessionTypes.PENDING,
    });

    let closestStartTime: string | null = null;

    const futureAppointments = appointments.filter((appointment) => {
      const startTime = appointment.start_time;
      const isFuture = getDiff(startTime) > 0;

      if (
        isFuture &&
        (!closestStartTime ||
          new Date(startTime).getTime() < new Date(closestStartTime).getTime())
      ) {
        closestStartTime = startTime;
      }

      return isFuture;
    });

    setAppointments(futureAppointments);

    if (closestStartTime) {
      setClosestAppointmentStartTime(closestStartTime);
    }
  };

  const onToggleShowAppointments = () =>
    setShowPendingAppointments(!showPendingAppointments);

  return (
    <SafeAreaView className={"absolute top-16 z-20 w-full"}>
      {!!appointments?.length && (
        <View className={"flex-row px-4 gap-1"}>
          <View className={"relative w-11 h-11 items-center justify-center"}>
            <Svg height={44} width={44} style={{ position: "absolute" }}>
              <Circle
                cx={22}
                cy={22}
                r={20}
                stroke={colors.primary}
                strokeWidth={4}
                strokeDasharray={Math.PI * 2 * 20}
                strokeDashoffset={(1 - progress) * Math.PI * 2 * 20}
                strokeLinecap={"round"}
                fill={"none"}
              />
            </Svg>
            <TouchableOpacity
              className={
                "w-full h-full items-center justify-center bg-textPrimary rounded-full"
              }
              style={shadowMd}
              onPress={onToggleShowAppointments}
            >
              <CalendarAddIcon color={colors.white} style={glow} />
              <View
                className={
                  "absolute -top-2 -right-3 bg-white rounded-full w-6 h-6 items-center justify-center"
                }
                style={shadowSm}
              >
                <Text
                  text={appointments.length.toString()}
                  color={ETextColor.PRIMARY}
                  size={"text-xs"}
                  bold
                />
              </View>
            </TouchableOpacity>
          </View>
          {showPendingAppointments && (
            <ScrollView style={{ maxHeight: height - 180 }}>
              <FlatList
                data={appointments}
                renderItem={({ item }) => (
                  <PendingAppointment
                    appointment={item}
                    fetchAppointments={fetchAppointments}
                  />
                )}
                contentContainerClassName={"gap-3"}
                scrollEnabled={false}
              />
            </ScrollView>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

export default PendingAppointments;
