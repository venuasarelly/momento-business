import { FlatList, TouchableOpacity } from "react-native";
import clsx from "clsx";
import { ETextColor, Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";

const { WHITE, DEFAULT, GRAY } = ETextColor;

interface Props {
  data: (string | number)[];
  onSelect: (item: string | number, index: number) => () => void;
  getIsSelected: (item: string | number, index: number) => boolean;
  getIsDisabled?: (index: number) => boolean;
  scrollEnabled?: boolean;
}

const TimeSelectionList = ({
  data,
  onSelect,
  getIsSelected,
  getIsDisabled,
  scrollEnabled = true,
}: Props) => {
  return (
    <FlatList
      data={data}
      contentContainerClassName={"justify-between gap-4 w-full"}
      numColumns={4}
      columnWrapperClassName={"gap-4 w-full justify-evenly"}
      scrollEnabled={scrollEnabled}
      renderItem={({ item, index }) => {
        const isSelected = getIsSelected(item, index);
        const disabled = getIsDisabled?.(index);

        return (
          <TouchableOpacity
            key={item}
            onPress={onSelect(item, index)}
            className={clsx(
              "py-2 w-20 items-center rounded-lg",
              isSelected ? "bg-primary" : disabled ? "bg-disabled" : "bg-white",
            )}
            style={shadows.shadowLg}
            disabled={disabled}
          >
            <Text
              text={item.toString()}
              color={isSelected ? WHITE : disabled ? GRAY : DEFAULT}
              bold={isSelected}
            />
          </TouchableOpacity>
        );
      }}
    />
  );
};

export default TimeSelectionList;
