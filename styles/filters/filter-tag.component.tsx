import { Pressable, View } from "react-native";
import clsx from "clsx";
import { Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";
import { IItem } from "@/shared/types";

export interface IFilterData {
  id: number | string;
  name: string;
}

interface Props extends IFilterData {
  isSelected: boolean;
  onPress: (filter?: IFilterData) => void;
  bgColor?: string;
  className?: string;
  unselectedClassName?: string;
  containerClassName?: string;
  addShadow?: boolean;
  disabled?: boolean;
  inverted?: boolean;
}

const FilterTag = ({
  name,
  isSelected,
  onPress,
  id,
  bgColor,
  className,
  unselectedClassName,
  containerClassName,
  addShadow = true,
  disabled,
  inverted,
}: Props) => {
  const onFilterPress = () => {
    !disabled && onPress(isSelected ? undefined : { id, name });
  };

  return (
    <Pressable onPress={onFilterPress} className={containerClassName}>
      <View
        className={clsx(
          "items-center p-1 min-h-8 rounded-full px-[10px]",
          isSelected
            ? inverted
              ? "bg-white"
              : "bg-primary"
            : `${bgColor || "bg-white"} ${unselectedClassName}`,
          disabled && "!bg-disabled !border-0",
          className,
        )}
        style={addShadow && shadows.shadowSm}
      >
        <Text
          className={clsx(
            "text-sm",
            {
              "text-white": isSelected || disabled,
            },
            inverted && isSelected && "!text-primary",
          )}
          semiBold={isSelected}
          text={name}
        />
      </View>
    </Pressable>
  );
};

export default FilterTag;
