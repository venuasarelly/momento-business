import { ReactNode } from "react";
import { View } from "react-native";
import clsx from "clsx";

interface Props {
  children: ReactNode;
  bg?: string;
}

const Tag = ({ children, bg }: Props) => {
  return (
    <View
      className={clsx(
        "flex flex-row gap-1 items-center justify-center rounded-3xl py-0.5 px-2",
        bg ?? "bg-grayBackground",
      )}
    >
      {children}
    </View>
  );
};

export default Tag;
