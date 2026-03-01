import { Text as NativeText, TextProps as NativeTextProps } from "react-native";
import { clsx } from "clsx";

interface Props extends NativeTextProps {
  text: string;
  center?: boolean;
}

export enum ETextColor {
  PRIMARY = "primary",
  SECONDARY = "secondary",
  WHITE = "white",
  DEFAULT = "default",
  DANGER = "error",
  DISABLED = "disabled",
  GRAY = "gray",
  GREEN = "green",
  RED = "red",
}

interface TextProps extends Props {
  bold?: boolean;
  semiBold?: boolean;
  color?: ETextColor;
  size?: string;
}

const Title = ({ text, center, className, ...rest }: Props) => {
  return (
    <NativeText
      {...rest}
      className={clsx(
        "text-textPrimary font-assistantBold text-2xl",
        center ? "text-center" : "text-left",
        className,
      )}
    >
      {text}
    </NativeText>
  );
};

const Text = ({
  text,
  bold,
  semiBold,
  center,
  color = ETextColor.DEFAULT,
  size,
  className,
  disabled,
  ...rest
}: TextProps) => {
  const textColor = {
    [ETextColor.PRIMARY]: "text-primary",
    [ETextColor.SECONDARY]: "text-textSecondary",
    [ETextColor.WHITE]: "text-white",
    [ETextColor.DEFAULT]: "text-textPrimary",
    [ETextColor.DANGER]: "text-error",
    [ETextColor.DISABLED]: "text-disabled",
    [ETextColor.GRAY]: "text-gray",
    [ETextColor.GREEN]: "text-greenText",
    [ETextColor.RED]: "text-redText",
  };

  return (
    <NativeText
      {...rest}
      className={clsx(
        textColor[disabled ? ETextColor.GRAY : color],
        size ?? "text-base",
        bold && "font-assistantBold",
        semiBold && "font-assistantSemiBold",
        !bold && !semiBold && "font-assistant",
        center ? "text-center" : "text-left",
        className,
      )}
    >
      {text}
    </NativeText>
  );
};

export { Title, Text };
