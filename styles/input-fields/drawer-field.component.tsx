import { ReactNode, useEffect, useState } from "react";
import { Pressable, TouchableOpacity } from "react-native";
import clsx from "clsx";
import FieldWithLabel from "./field-with-label.component";
import { ETextColor, Text } from "../text.component";

const { PRIMARY, SECONDARY, GRAY } = ETextColor;

interface Props {
  label: string;
  placeholder?: string;
  value?: string;
  onChange?: () => void;
  isFocused?: boolean;
  icon?: ReactNode;
  rowField?: boolean;
  disabled?: boolean;
}

const DrawerField = ({
  label,
  placeholder = "",
  value,
  onChange,
  isFocused: isFocusedInit,
  icon,
  rowField,
  disabled,
}: Props) => {
  const [isFocused, setIsFocused] = useState(isFocusedInit ?? false);

  useEffect(() => {
    setIsFocused(false);
  }, [value]);

  const onPress = () => {
    if (!disabled) {
      setIsFocused(true);
      onChange?.();
    }
  };

  return (
    <FieldWithLabel label={label} isFocused={isFocused} rowField={rowField}>
      <Pressable
        className={clsx(
          "border h-10 rounded-md p-2 flex flex-row justify-between items-center",
          !!value && !disabled ? "bg-grayBackground" : "bg-transparent",
          isFocused ? "border-primary" : "border-gray",
        )}
        onPress={onPress}
      >
        <Text
          text={!!value ? value : placeholder}
          color={disabled ? GRAY : !!value ? PRIMARY : SECONDARY}
        />
        {icon}
      </Pressable>
    </FieldWithLabel>
  );
};

export default DrawerField;
