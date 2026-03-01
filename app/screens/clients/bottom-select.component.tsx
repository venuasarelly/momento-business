import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import IconButton from "@/styles/buttons/icon-button.component";
import colors from "@/styles/theme/colors";
import DeleteIcon from "@/assets/icons/delete-icon.svg";
import AddGiftIcon from "@/assets/icons/primary-add-gift-icon.svg";
import CheckGiftIcon from "@/assets/icons/check-gift-icon.svg";
import constants from "./constants";

const { selectedAmountTitle } = constants;

interface Props {
  selectedAmount: number;
  isPromotionsView: boolean;
  onAddGift: () => void;
  onSecondButtonPress: () => void;
}

const BottomSelect = ({
  selectedAmount,
  onAddGift,
  onSecondButtonPress,
  isPromotionsView,
}: Props) => {
  return (
    <View className={"absolute bottom-0 w-full p-4 pt-2.5 bg-textPrimary h-28"}>
      <View className={"items-center flex-row justify-between"}>
        <IconButton
          Icon={AddGiftIcon}
          onPress={onAddGift}
          bgColor={"bg-white"}
        />
        <Text
          text={selectedAmountTitle(selectedAmount)}
          bold
          size={"text-lg"}
          color={ETextColor.WHITE}
        />
        <IconButton
          Icon={isPromotionsView ? CheckGiftIcon : DeleteIcon}
          onPress={onSecondButtonPress}
          bgColor={"bg-white"}
          color={colors.primary}
        />
      </View>
    </View>
  );
};

export default BottomSelect;
