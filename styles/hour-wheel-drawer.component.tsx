import { useEffect, useState } from "react";
import { View } from "react-native";
import WheelPickerExpo from "react-native-wheel-picker-expo";
import { Text } from "@/styles/text.component";
import Drawer from "@/styles/drawer.component";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";

const { save, hourOptions, minutesOptions } = sharedConstants;

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (time: string) => void;
  selectedTime?: string;
}

const HourWheelDrawer = ({ open, onClose, onSave, selectedTime }: Props) => {
  const [hour, setHour] = useState("00");
  const [minute, setMinute] = useState("00");

  useEffect(() => {
    if (selectedTime && selectedTime.includes(":")) {
      const [h, m] = selectedTime.split(":");
      setHour(h);
      setMinute(m);
    } else {
      setHour("00");
      setMinute("00");
    }
  }, [selectedTime]);

  const handleSave = () => {
    onSave(`${hour}:${minute}`);
    onClose();
  };

  return (
    <Drawer
      isOpen={open}
      onClose={onClose}
      buttonText={save}
      onPress={handleSave}
      cancelButton
    >
      <View className={"flex-row justify-around items-center"}>
        <WheelPickerExpo
          items={minutesOptions}
          initialSelectedIndex={minutesOptions.findIndex(
            (m) => m.value === minute,
          )}
          onChange={({ item }) => setMinute(item.value)}
          selectedStyle={{ borderColor: colors.gray, borderWidth: 2 }}
          height={200}
        />
        <Text text={":"} size={"text-2xl"} />
        <WheelPickerExpo
          items={hourOptions}
          initialSelectedIndex={parseInt(hour, 10)}
          onChange={({ item }) => setHour(item.value)}
          selectedStyle={{ borderColor: colors.gray, borderWidth: 2 }}
          height={200}
        />
      </View>
    </Drawer>
  );
};

export default HourWheelDrawer;
