import { FlatList, TouchableOpacity, View } from "react-native";
import Drawer from "@/styles/drawer.component";
import { ETextColor, Text } from "@/styles/text.component";

const { DEFAULT, PRIMARY } = ETextColor;

interface Props {
  open: boolean;
  options: any[];
  onClose: () => void;
  title: string;
  setSelectedOption: (selectedOption: any) => void;
  selectedOption?: any;
  top?: boolean;
  buttonText?: string;
  onButtonPress?: () => void;
  getIsSelected?: (option: any) => boolean;
}

const OptionsListDrawer = ({
  open,
  options,
  onClose,
  title,
  setSelectedOption,
  selectedOption,
  top,
  buttonText,
  onButtonPress,
  getIsSelected,
}: Props) => {
  const onSelectOption = (option: any) => () => {
    setSelectedOption(option);
  };

  return (
    <Drawer
      isOpen={open}
      onClose={onClose}
      title={title}
      top={top}
      buttonText={buttonText}
      onPress={onButtonPress}
    >
      <FlatList
        data={options}
        ItemSeparatorComponent={() => (
          <View className={"h-[1px] w-full bg-gray"} />
        )}
        renderItem={({ item }) => {
          const { id, name } = item;
          const isSelected = getIsSelected
            ? getIsSelected(item)
            : selectedOption?.id === id;

          return (
            <TouchableOpacity className={"py-5"} onPress={onSelectOption(item)}>
              <Text
                bold={isSelected}
                text={name}
                color={isSelected ? PRIMARY : DEFAULT}
              />
            </TouchableOpacity>
          );
        }}
      />
    </Drawer>
  );
};

export default OptionsListDrawer;
