import { FlatList, TouchableOpacity } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import constants from "../login.constants";

const { genderOptions } = constants;

interface Props {
  selectedGender: string;
  onChange: (text: string) => void;
  onClose: () => void;
}

const GenderPicker = ({ selectedGender, onChange, onClose }: Props) => {
  const onPress = (text: string) => () => {
    onChange(text);
    onClose();
  };

  return (
    <FlatList
      data={genderOptions}
      renderItem={({ item }) => {
        const isSelected = selectedGender === item.value;
        return (
          <TouchableOpacity
            className={"p-4 pr-0"}
            onPress={onPress(item.value)}
          >
            <Text
              text={item.title}
              color={isSelected ? ETextColor.PRIMARY : ETextColor.DEFAULT}
              semiBold={isSelected}
              size={"text-lg"}
            />
          </TouchableOpacity>
        );
      }}
    />
  );
};

export default GenderPicker;
