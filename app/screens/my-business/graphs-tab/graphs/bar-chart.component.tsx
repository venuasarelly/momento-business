import { View, Text as RNText } from "react-native";
import { Text } from "@/styles/text.component";
import { IStatisticsGroup } from "@/shared/models";
import constants from "../graphs-tab.constants";

interface BarChartProps {
  data: IStatisticsGroup[];
}

const { noDataText } = constants;
const AVAILABLE_HEIGHT = 100;

const BarChart = ({ data }: BarChartProps) => {
  const totalPercentage = data.reduce((sum, item) => sum + item.percentage, 0);
  const hasData = data.length > 0 && totalPercentage > 0;
  const maxValue = Math.max(...data.map((item) => item.total));

  if (!hasData) {
    return (
      <View
        className={
          "flex-row h-[136px] justify-evenly w-full opacity-40 relative"
        }
      >
        <View className={"absolute inset-0 justify-center items-center"}>
          <RNText
            className={"text-sm font-medium text-center !text-textSecondary"}
          >
            {noDataText}
          </RNText>
        </View>
      </View>
    );
  }

  return (
    <View className={"flex-row h-[136px] justify-evenly w-full"}>
      {data.map((item) => {
        const barHeight = (item.total / maxValue) * AVAILABLE_HEIGHT || 0;

        return (
          <View
            key={item.group}
            className="justify-between h-full items-center"
          >
            <Text text={`${item.percentage}%`} semiBold size={"text-xs"} />
            <View className="items-center">
              <View
                className="w-5 bg-primary rounded-md"
                style={{ height: barHeight }}
              />
              <Text text={item.group} semiBold size={"text-[10px]"} />
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default BarChart;
