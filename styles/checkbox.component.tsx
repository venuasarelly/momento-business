import { TouchableOpacity, View } from "react-native";
import tw from "tailwind-react-native-classnames";
import { Text } from "./text.component";
import VIcon from "@/assets/icons/v-primary-icon.svg";

interface Props {
  selected: boolean;
  onPress: (selected: boolean) => void;
  text?: string;
  size?: string;
}

const CheckBox = ({ selected, onPress, text, size = "text-sm" }: Props) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(!selected)}
      className={"flex flex-row gap-2 items-center"}
    >
      <View
        className={
          "w-6 h-6 rounded-md border-solid border-2 border-textSecondary"
        }
      >
        {!!selected && <VIcon width={20} height={20} style={tw`-mr-1 -mt-1`} />}
      </View>
      {text && <Text text={text} size={size} />}
    </TouchableOpacity>
  );
};

export default CheckBox;
