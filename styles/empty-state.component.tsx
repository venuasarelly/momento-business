import { ActivityIndicator, View } from "react-native";
import clsx from "clsx";
import { ETextColor, Text } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import colors from "./theme/colors";

const { emptyStateText } = sharedConstants;

interface Props {
  title: string;
  isLoading: boolean;
  className?: string;
}

const EmptyState = ({ title, className, isLoading }: Props) => {
  return (
    <View className={clsx("h-full items-center justify-center", className)}>
      {isLoading ? (
        <ActivityIndicator
          size={"large"}
          color={colors.primary}
          className={"w-[18rem] h-[18rem]"}
        />
      ) : (
        <Text
          text={emptyStateText(title)}
          bold
          size={"text-2xl"}
          color={ETextColor.SECONDARY}
        />
      )}
    </View>
  );
};

export default EmptyState;
