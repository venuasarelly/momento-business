import { ReactNode, useState } from "react";
import { Image, ImageSourcePropType, Pressable, View } from "react-native";
import clsx from "clsx";
import { Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";
import ArrowDownIcon from "@/assets/icons/arrow-down-icon.svg";
import { IImage } from "@/shared/types";
import colors from "@/styles/theme/colors";

interface Props {
  name: string;
  image?: IImage;
  isSelected: boolean;
  onPress: () => void;
  showMoreContent: ReactNode;
}

const ShowMoreCardCard = ({
  name,
  image,
  isSelected,
  onPress,
  showMoreContent,
}: Props) => {
  const [showMore, setShowMore] = useState(false);

  const onToggleShowMore = () => setShowMore((prev) => !prev);

  return (
    <Pressable
      className={clsx(
        "flex bg-white rounded-3xl p-2 mx-1 border",
        isSelected ? "border-primary" : "border-transparent",
      )}
      style={shadows.shadowSm}
      onPress={onPress}
    >
      <View className={"flex flex-row items-center justify-between"}>
        <View className={"flex flex-row gap-2 items-center"}>
          <Image
            source={image as ImageSourcePropType}
            className={"w-14 h-14 rounded-full"}
            resizeMode={"cover"}
          />
          <Text semiBold text={name} />
        </View>
        <Pressable onPress={onToggleShowMore}>
          <ArrowDownIcon
            style={{ transform: showMore ? [{ rotate: "180deg" }] : "" }}
            color={colors.textSecondary}
          />
        </Pressable>
      </View>
      {showMore && showMoreContent}
    </Pressable>
  );
};

export default ShowMoreCardCard;
