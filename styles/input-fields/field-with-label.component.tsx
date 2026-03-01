import { ReactNode, useEffect, useState } from "react";
import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import clsx from "clsx";

const { DEFAULT, PRIMARY, DANGER } = ETextColor;

interface Props {
  label: string;
  isFocused: boolean;
  children: ReactNode;
  error?: boolean;
  rowField?: boolean;
}

const FieldWithLabel = ({
  label,
  isFocused,
  children,
  error = false,
  rowField,
}: Props) => {
  const [textColor, setTextColor] = useState(DEFAULT);

  useEffect(() => {
    setTextColor(error ? DANGER : isFocused ? PRIMARY : DEFAULT);
  }, [isFocused, error]);

  return (
    <View className={clsx("flex gap-1", rowField ? "flex-1" : "w-full")}>
      <Text text={label} semiBold color={textColor} />
      {children}
    </View>
  );
};

export default FieldWithLabel;
