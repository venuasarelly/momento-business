import React from "react";
import { TouchableOpacity, View } from "react-native";
import { SvgProps } from "react-native-svg";
import clsx from "clsx";
import { ETextColor, Text } from "../text.component";

interface Props {
  Icon: React.FC<SvgProps>;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
  bgColor?: string;
  className?: string;
  countIndicator?: number;
  ref?: React.LegacyRef<View>;
}

const IconButton = React.forwardRef<View, Props>(
  (
    {
      Icon,
      onPress,
      disabled,
      color,
      bgColor,
      className,
      countIndicator,
      ...props
    }: Props,
    ref,
  ) => {
    return (
      <TouchableOpacity
        className={clsx(
          "rounded-full p-2 flex items-center justify-center relative",
          disabled
            ? "bg-background opacity-45"
            : bgColor ?? "bg-grayBackground",
          className,
        )}
        disabled={disabled}
        onPress={onPress}
        ref={ref}
        {...props}
      >
        <Icon color={color} />
        {countIndicator && (
          <View
            className={clsx(
              "absolute -top-2.5 -left-2.5 rounded-full w-6 h-6 items-center justify-center",
              disabled ? "bg-gray" : "bg-primary",
            )}
          >
            <Text
              text={countIndicator.toString()}
              size={"text-xs"}
              color={ETextColor.WHITE}
              bold
            />
          </View>
        )}
      </TouchableOpacity>
    );
  },
);

export default IconButton;
