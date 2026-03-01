import { Platform, Text as RNText, View } from "react-native";
import { PieChart as PieChartComponent } from "react-native-chart-kit";
import shadows from "@/styles/theme/shadows";
import constants from "../graphs-tab.constants";
import { IExtendedStatisticsGroup } from "./pie-chart-card.component";

const isIos = Platform.OS === "ios";
const { noDataText } = constants;

interface Props {
  data: IExtendedStatisticsGroup[];
  pieSize?: number;
}

const PieChart = ({ data, pieSize = 138 }: Props) => {
  const totalPercentage = data.reduce((sum, item) => sum + item.percentage, 0);
  let accumulatedAngle = -90;
  const radius = pieSize / 2;

  const pieData = data.map((item) => ({
    population: item.percentage,
    color: item.color,
  }));

  const hasData = data.length > 0 && totalPercentage > 0;

  if (!hasData) {
    return (
      <View
        className={"relative opacity-40"}
        style={{ width: pieSize, height: pieSize, direction: "rtl" }}
      >
        <View
          className={"bg-gray justify-center items-center rounded-full"}
          style={{
            width: pieSize,
            height: pieSize,
          }}
        >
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
    <View
      className={"relative"}
      style={{ width: pieSize, height: pieSize, direction: "rtl" }}
    >
      <PieChartComponent
        data={pieData}
        width={pieSize}
        height={pieSize}
        chartConfig={{
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor={"population"}
        backgroundColor={"transparent"}
        paddingLeft={"10"}
        center={[35, 0]}
        absolute
        hasLegend={false}
      />
      {data.map((item, index) => {
        if (item.percentage <= 0) return <View key={index} />;

        const sliceAngle = (item.percentage / totalPercentage) * 360;
        const midAngle = accumulatedAngle + sliceAngle / 2;
        accumulatedAngle += sliceAngle;

        const radians = (midAngle * Math.PI) / 180;
        const distance = radius * 0.75;

        const x = radius + distance * Math.cos(radians) - 10;
        const y = radius + distance * Math.sin(radians) - 10;

        return (
          <View
            key={index}
            style={{
              position: "absolute",
              left: isIos ? undefined : x,
              right: isIos ? x : undefined,
              top: y,
              backgroundColor: "white",
              paddingHorizontal: 6,
              paddingVertical: 2,
              borderRadius: 4,
              ...shadows.shadowMd,
            }}
          >
            <RNText
              style={{
                color: item.color,
                fontWeight: "bold",
                fontSize: 10,
              }}
            >
              {item.percentage}%
            </RNText>
          </View>
        );
      })}
    </View>
  );
};

export default PieChart;
