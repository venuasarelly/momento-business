import { Pressable } from "react-native";
import ArrowIcon from "@/assets/icons/back-icon.svg";
import { ETextColor, Text } from "./text.component";
import colors from "./theme/colors";

interface Props {
  text: string;
  onPress: () => void;
}

const DropdownHeader = ({ text, onPress }: Props) => {
  return (
    <Pressable className={"flex flex-row items-center gap-2"} onPress={onPress}>
      <Text
        text={text || ""}
        semiBold
        size={"text-sm"}
        color={ETextColor.PRIMARY}
      />
      <ArrowIcon
        color={colors.primary}
        style={{ transform: [{ rotate: "90deg" }] }}
      />
    </Pressable>
  );
};

export default DropdownHeader;
