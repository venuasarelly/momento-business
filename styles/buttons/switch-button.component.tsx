import { Platform, Switch, SwitchProps } from "react-native";
import colors from "@/styles/theme/colors";

const { primary, grayBackground, white } = colors;

const SwitchButton = (props: SwitchProps) => {
  return (
    <Switch
      trackColor={{ true: primary, false: grayBackground }}
      thumbColor={
        Platform.OS === "android"
          ? props.value
            ? white
            : grayBackground
          : undefined
      }
      {...props}
    />
  );
};

export default SwitchButton;
