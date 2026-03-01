import { IPromotion } from "@/shared/types";
import { getShortDate } from "@/utils/helpers/date-helpers";
import { Text } from "react-native";
import constants from "../constants";
import clsx from "clsx";

const {
  promotionDescriptionStart,
  promotionDescriptionDetails,
  promotionDescriptionEnd,
} = constants;
export const RLM = "\u200F";

interface Props {
  name?: string;
  promotion: IPromotion;
  textCenter?: boolean;
}

const PromotionText = ({ promotion, name = "", textCenter = true }: Props) => {
  const startText = promotionDescriptionStart(name);
  const detailsText = promotionDescriptionDetails(
    promotion.details,
    getShortDate(promotion.expires_at),
  );

  return (
    <Text className={clsx(textCenter ? "text-center" : "text-left w-3/4")}>
      {RLM}
      {startText} <Text className={"text-primary"}>{detailsText}</Text>
      {promotionDescriptionEnd}
      {RLM}
    </Text>
  );
};

export default PromotionText;
