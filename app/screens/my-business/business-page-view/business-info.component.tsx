import { useState } from "react";
import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import { IAvailability, IUser } from "@/shared/types";
import sharedConstants from "@/shared/constants";
import LocationIcon from "@/assets/icons/location-icon.svg";
import ClockIcon from "@/assets/icons/clock-icon.svg";
import PhoneIcon from "@/assets/icons/phone-icon.svg";
import InfoIcon from "@/assets/icons/info-icon.svg";
import constants from "./business-page.constants";

const { SECONDARY } = ETextColor;
const { textSecondary } = colors;
const { seeAll, hide } = constants;
const { engToHebDays } = sharedConstants;

interface Props {
  business: IUser;
}

const BusinessInfo = ({ business }: Props) => {
  const { description, address, availability, phone, notes } = business ?? {};
  const [showAll, setShowAll] = useState(false);

  const getSortedAvailability = () => {
    const dayOrder = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

    return dayOrder.map((dayKey) => {
      const existingDay = availability?.find((day) => day.day === dayKey);
      if (existingDay) {
        return existingDay;
      }

      return {
        day: dayKey,
        time: [{ start: "סגור", end: "" }],
      };
    });
  };

  const toggleShowAll = () => setShowAll((prev) => !prev);

  return (
    <View className={"flex gap-2"}>
      <Text text={description} semiBold color={SECONDARY} />
      <View className={"flex flex-row gap-2 items-center"}>
        <LocationIcon color={textSecondary} />
        <Text text={address?.address} color={SECONDARY} />
      </View>
      <View className={"flex flex-row gap-2 items-center"}>
        <PhoneIcon color={textSecondary} />
        <Text text={phone} color={SECONDARY} />
      </View>
      <View className={"flex flex-row gap-2"}>
        <ClockIcon style={{ marginTop: 2 }} color={textSecondary} />
        <View className={"flex gap-2"}>
          {getSortedAvailability().map((day) => {
            const dayText = engToHebDays[day.day as keyof typeof engToHebDays];

            return (
              dayText && (
                <View
                  className={"flex flex-row items-center gap-3 max-w-32 w-32"}
                  key={dayText}
                >
                  <Text text={dayText} color={SECONDARY} />
                  <Text
                    text={day.time
                      .map((time) =>
                        time.end
                          ? [time.start, time.end].join(" - ")
                          : time.start,
                      )
                      .join(", ")}
                    color={SECONDARY}
                  />
                </View>
              )
            );
          })}
        </View>
      </View>
      {notes && (
        <View
          className={"p-2 rounded-lg bg-grayBackground gap-1"}
          style={shadows.shadowMd}
        >
          <View className={"flex flex-row gap-2 max-w-[90%]"}>
            <InfoIcon />
            <Text
              text={notes}
              semiBold
              color={SECONDARY}
              numberOfLines={showAll ? undefined : 2}
            />
          </View>
          <Text
            text={showAll ? hide : seeAll}
            semiBold
            className={"underline self-end"}
            color={SECONDARY}
            onPress={toggleShowAll}
          />
        </View>
      )}
    </View>
  );
};

export default BusinessInfo;
