import { ReactNode } from "react";
import { Dimensions, View } from "react-native";
import { Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";

const { width } = Dimensions.get("window");

interface Props {
  title: string;
  children: ReactNode;
}

const UsersStatisticsCardWrapper = ({ title, children }: Props) => {
  const SCREEN_WIDTH = Math.floor(width - 60);

  return (
    <View
      className={"bg-white py-3 px-2 gap-2 rounded-lg w-full"}
      style={{ width: SCREEN_WIDTH, ...shadows.shadowMd }}
    >
      <Text text={title} bold className={"self-end"} />
      {children}
    </View>
  );
};

export default UsersStatisticsCardWrapper;
