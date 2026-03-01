import { View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import { IServiceStatisticsGroup } from "@/shared/models";
import constants from "../graphs-tab.constants";

const { serviceDataSubtitle } = constants;

interface IExtendedServiceStatisticsGroup extends IServiceStatisticsGroup {
  color: string;
}

interface Props {
  serviceData: IExtendedServiceStatisticsGroup;
}

const ServiceDataCard = ({ serviceData }: Props) => {
  const { group, totalGain, workTime, clients, color } = serviceData;

  return (
    <View className={"flex-row justify-between w-full gap-2 py-3"}>
      <View className={"gap-1"}>
        <View className={"flex-row gap-2 items-center"}>
          <View
            className={"w-2.5 h-2.5 rounded-full"}
            style={{ backgroundColor: color }}
          />
          <Text text={group} bold />
        </View>
        <Text
          text={serviceDataSubtitle(workTime, clients)}
          color={ETextColor.SECONDARY}
        />
      </View>
      <Text text={`₪${totalGain.toLocaleString()}`} bold />
    </View>
  );
};

export default ServiceDataCard;
