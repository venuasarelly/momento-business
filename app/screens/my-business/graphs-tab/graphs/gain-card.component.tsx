import { View } from "react-native";
import clsx from "clsx";
import { ETextColor, Text } from "@/styles/text.component";
import shadows from "@/styles/theme/shadows";
import FullArrowIcon from "@/assets/icons/full-arrow-icon.svg";
import RedArrowIcon from "@/assets/icons/red-arrow-icon.svg";
import constants from "../graphs-tab.constants";

const { gainTitle, gainPreview } = constants;
const { PRIMARY, GREEN, RED } = ETextColor;

interface Props {
  isMonthTab: boolean;
  gain: number;
  growthRate?: number;
}

const GainCard = ({ isMonthTab, gain, growthRate }: Props) => {
  const isPositiveGrowth = (growthRate || 0) >= 0;
  const showGrowthRate =
    typeof growthRate === "number" && !isNaN(growthRate) && growthRate !== 0;
  const Arrow = isPositiveGrowth ? FullArrowIcon : RedArrowIcon;

  return (
    <View
      className={"bg-white py-3 px-2 gap-4 rounded-lg mx-4"}
      style={shadows.shadowMd}
    >
      <Text text={gainTitle(isMonthTab)} semiBold color={PRIMARY} />
      <View className={"flex-row justify-between items-end"}>
        <Text
          text={gainPreview(gain)}
          semiBold
          color={PRIMARY}
          size={"text-4xl"}
        />
        {showGrowthRate && (
          <View
            className={clsx(
              "flex-row items-center gap-1 py-0.5 px-3 rounded-2xl border-[1px] h-min",
              isPositiveGrowth
                ? "border-greenBorder bg-greenBackground"
                : "border-redBorder bg-redBackground",
            )}
          >
            <Text
              text={`${growthRate}%`}
              semiBold
              color={isPositiveGrowth ? GREEN : RED}
            />
            <Arrow />
          </View>
        )}
      </View>
    </View>
  );
};

export default GainCard;
