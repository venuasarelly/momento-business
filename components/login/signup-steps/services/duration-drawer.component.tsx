import { useEffect, useState } from "react";
import { View } from "react-native";
import WheelPickerExpo from "react-native-wheel-picker-expo";
import Drawer from "@/styles/drawer.component";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";
import constants from "../../login.constants";

const { DEFAULT, PRIMARY } = ETextColor;
const { durationHours, durationMinutes, duration, serviceLessThan15Mins } =
  constants;
const { save } = sharedConstants;

interface Props {
  open: boolean;
  onClose: () => void;
  time?: number;
  setTime: (value: number) => void;
}

const DurationDrawer = ({ open, onClose, time, setTime }: Props) => {
  const [error, setError] = useState(false);
  const [selectedTimes, setSelectedTimes] = useState<Record<string, number>>(
    {},
  );

  useEffect(() => {
    setSelectedTimes({
      hours: time ? time - (time % 60) : 60,
      minutes: time ? time % 60 : 0,
    });
  }, [open]);

  const onSelectOption = (time: number, hours: boolean) => {
    setError(false);
    hours
      ? setSelectedTimes((prev) => ({ ...prev, hours: time }))
      : setSelectedTimes((prev) => ({ ...prev, minutes: time }));
  };

  const onSave = () => {
    const totalTime = selectedTimes.hours + selectedTimes.minutes;
    if (!totalTime) {
      setError(true);
    } else {
      setTime(selectedTimes.hours + selectedTimes.minutes);
      onClose();
    }
  };

  const selectedHour = durationHours.findIndex(
    (item) => selectedTimes.hours === item.value,
  );
  const selectedMinute = durationMinutes.findIndex(
    (item) => selectedTimes.minutes === item.value,
  );

  const getColor = (label: string, hours: boolean) => {
    const options = hours ? durationHours : durationMinutes;
    const selectedTime = hours ? selectedTimes.hours : selectedTimes.minutes;

    return label === options.find((item) => selectedTime === item.value)?.label
      ? PRIMARY
      : DEFAULT;
  };

  return (
    <Drawer
      isOpen={open}
      onClose={onClose}
      title={duration}
      buttonText={save}
      onPress={onSave}
    >
      <View>
        {error && (
          <Text
            text={serviceLessThan15Mins}
            color={ETextColor.DANGER}
            size={"text-sm"}
          />
        )}
        <View className={"flex flex-row w-full"}>
          <WheelPickerExpo
            width={"50%"}
            items={durationHours}
            initialSelectedIndex={selectedHour}
            onChange={({ item }) => onSelectOption(item.value, true)}
            selectedStyle={{ borderColor: colors.gray, borderWidth: 2 }}
            renderItem={(item) => (
              <Text text={item.label} color={getColor(item.label, true)} />
            )}
          />
          <WheelPickerExpo
            width={"50%"}
            items={durationMinutes}
            initialSelectedIndex={selectedMinute}
            onChange={({ item }) => onSelectOption(item.value, false)}
            selectedStyle={{ borderColor: colors.gray, borderWidth: 2 }}
            renderItem={(item) => (
              <Text text={item.label} color={getColor(item.label, false)} />
            )}
          />
        </View>
      </View>
    </Drawer>
  );
};

export default DurationDrawer;
