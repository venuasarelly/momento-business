import { ReactNode } from "react";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import clsx from "clsx";
import { ETextColor, Text } from "../text.component";

export enum EButtonType {
  PRIMARY = "primary",
  GHOST = "ghost",
  GHOST_PRIMARY = "ghost_primary",
  DEFAULT = "default",
}

interface Props {
  label: string;
  onPress: () => void;
  type?: EButtonType;
  disabled?: boolean;
  icon?: ReactNode;
  buttonsRow?: boolean;
  className?: string;
  loading?: boolean;
  addButtonRowClasses?: boolean;
}

const Button = ({
  label,
  onPress,
  type = EButtonType.DEFAULT,
  disabled,
  icon,
  buttonsRow = false,
  className,
  loading,
  addButtonRowClasses = true,
}: Props) => {
  const buttonClassNames = {
    [EButtonType.PRIMARY]: "bg-primary",
    [EButtonType.GHOST]: "bg-transparent",
    [EButtonType.GHOST_PRIMARY]: "bg-transparent",
    [EButtonType.DEFAULT]: "bg-transparent border border-gray",
  };

  const textColor = {
    [EButtonType.PRIMARY]: ETextColor.WHITE,
    [EButtonType.GHOST]: ETextColor.DEFAULT,
    [EButtonType.GHOST_PRIMARY]: ETextColor.PRIMARY,
    [EButtonType.DEFAULT]: ETextColor.DEFAULT,
  };

  const disabledButtonClassNames = type.includes("ghost") ? "" : "bg-disabled";
  const disabledTextColor = type.includes("ghost")
    ? ETextColor.DISABLED
    : ETextColor.WHITE;

  const onClick = () => {
    if (disabled || loading) return;
    onPress();
  };

  return (
    <TouchableOpacity
      className={clsx(
        "rounded-md p-2 flex flex-row gap-2 items-center justify-center",
        disabled ? disabledButtonClassNames : buttonClassNames[type],
        addButtonRowClasses && (buttonsRow ? "flex-1" : "w-full"),
        className,
      )}
      onPress={onClick}
      disabled={disabled}
    >
      {loading ? (
        <ActivityIndicator color={textColor[type]} />
      ) : (
        <>
          {icon}
          <Text
            color={disabled ? disabledTextColor : textColor[type]}
            semiBold
            text={label}
          />
        </>
      )}
    </TouchableOpacity>
  );
};

export default Button;
