import clsx from "clsx";
import { ReactNode } from "react";
import { View } from "react-native";

interface Props {
  children: ReactNode;
  bg?: string;
  className?: string;
}

const Tag = ({ children, bg, className }: Props) => {
  return (
    <View
      className={clsx(
        "flex flex-row gap-1 items-center justify-center rounded-3xl py-0.5 px-2",
        bg ?? "bg-grayBackground",
        className,
      )}
    >
      {children}
    </View>
  );
};

export default Tag;
