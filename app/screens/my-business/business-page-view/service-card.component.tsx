import { Pressable, View } from "react-native";
import Tag from "@/styles/tag/tag.component";
import { ETextColor, Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";
import colors from "@/styles/theme/colors";
import { IService } from "@/shared/types";
import ClockIcon from "@/assets/icons/clock-icon.svg";
import constants from "./business-page.constants";

const { minutes } = constants;

interface Props {
  service: IService;
}

const ServiceCard = ({ service }: Props) => {
  const { name, duration, price } = service;
  const durationText = `${duration} ${minutes}`;
  const priceText = `${price}₪`;

  return (
    <Pressable
      className={"flex gap-2 rounded-xl p-3 bg-white m-1"}
      style={shadows.shadowSm}
    >
      <Text text={name} bold size={"text-xl"} />
      <View className={"flex flex-row justify-between"}>
        <Tag>
          <ClockIcon color={colors.textSecondary} />
          <Text text={durationText} semiBold color={ETextColor.SECONDARY} />
        </Tag>
        <Tag bg={"bg-primary"}>
          <Text text={priceText} color={ETextColor.WHITE} />
        </Tag>
      </View>
    </Pressable>
  );
};

export default ServiceCard;
