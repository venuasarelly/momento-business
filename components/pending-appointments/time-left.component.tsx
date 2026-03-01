import { useEffect, useState } from "react";
import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import {
  getDiff,
  getTimeLeft,
  HOUR_MILLISECONDS,
} from "@/utils/helpers/date-helpers";
import HourglassIcon from "@/assets/icons/hourglass-icon.svg";

const { PRIMARY } = ETextColor;

interface Props {
  startTime: string;
  fetchAppointments: () => void;
}

const TimeLeft = ({ startTime, fetchAppointments }: Props) => {
  const [timeLeft, setTimeLeft] = useState<string>();
  const [shouldShow, setShouldShow] = useState(true);

  useEffect(() => {
    const diff = getDiff(startTime);

    if (diff > 24 * HOUR_MILLISECONDS) {
      setShouldShow(false);
      return;
    }

    const interval = setInterval(() => {
      const diff = getDiff(startTime);

      if (diff <= 0) {
        fetchAppointments();
        setTimeLeft("00:00");
        clearInterval(interval);
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      setTimeLeft(getTimeLeft(totalSeconds));
    }, 1000);

    return () => clearInterval(interval);
  }, [startTime]);

  if (!timeLeft || !shouldShow) return <></>;

  return (
    <View className="flex-row bg-white rounded-xl px-2 py-1 gap-1 items-center">
      <HourglassIcon />
      <Text text={timeLeft} semiBold color={PRIMARY} size="text-xs" />
    </View>
  );
};

export default TimeLeft;
