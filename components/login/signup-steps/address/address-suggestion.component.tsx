import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import LocationIcon from "@/assets/icons/location-circle-icon.svg";
import CornerIcon from "@/assets/icons/corner-icon.svg";
import { ISuggestion } from "@/utils/api/mapbox/suggest-addresses";

interface Props {
  suggestion: ISuggestion;
}

const AddressSuggestion = ({ suggestion }: Props) => {
  return (
    <View className={"flex flex-row gap-2 items-center w-full justify-between"}>
      <View className={"flex flex-row gap-4 items-center"}>
        <LocationIcon
          fill={colors.grayBackground}
          color={colors.grayBackground}
        />
        <View className={"flex w-[80%]"}>
          <Text semiBold text={suggestion.name} />
          <Text
            semiBold
            text={suggestion.place_formatted}
            color={ETextColor.SECONDARY}
          />
        </View>
      </View>
      <CornerIcon />
    </View>
  );
};

export default AddressSuggestion;
