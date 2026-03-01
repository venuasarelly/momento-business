import { useMemo } from "react";
import { FlatList, View } from "react-native";
import { Text } from "@/styles/text.component";
import { IServiceStatisticsGroup } from "@/shared/models";
import colors from "@/styles/theme/colors";
import constants from "../graphs-tab.constants";
import PieChart from "./pie-chart.component";
import ServiceDataCard from "./service-data-card.component";

const { servicesAndIncomeTitle } = constants;
const {
  chartMagenta,
  chartBlue,
  chartLightOrange,
  chartGray,
  chartPink,
  chartLightRed,
  chartLightBrown,
  chartDarkBrown,
  chartYellow,
  chartClay,
  chartOrange,
  chartBrown,
  chartIndigo,
  chartLightPurple,
  chartPurple,
  chartDarkCyan,
  chartDarkBlue,
  chartDarkIndigo,
  chartLavender,
  chartVibrantBlue,
  chartSkyBlue,
  chartCyan,
  chartLightCyan,
  chartMutedGray,
  chartDarkGreen,
  chartGreen,
  chartTeal,
  chartMintGreen,
  chartLightGreen,
  chartEmerald,
  chartLimeGreen,
  chartLavenderPink,
  chartGrape,
  chartRose,
  chartPalePink,
} = colors;

const chartColors = [
  chartMagenta,
  chartBlue,
  chartLightOrange,
  chartGray,
  chartPink,
  chartLightRed,
  chartLightBrown,
  chartDarkBrown,
  chartYellow,
  chartClay,
  chartOrange,
  chartBrown,
  chartIndigo,
  chartLightPurple,
  chartPurple,
  chartDarkCyan,
  chartDarkBlue,
  chartDarkIndigo,
  chartLavender,
  chartVibrantBlue,
  chartSkyBlue,
  chartCyan,
  chartLightCyan,
  chartMutedGray,
  chartDarkGreen,
  chartGreen,
  chartTeal,
  chartMintGreen,
  chartLightGreen,
  chartEmerald,
  chartLimeGreen,
  chartLavenderPink,
  chartGrape,
  chartRose,
  chartPalePink,
];

interface Props {
  byService: IServiceStatisticsGroup[];
}

const ServicesAndIncome = ({ byService }: Props) => {
  const groupByServiceWithColors = useMemo(() => {
    if (byService.length === 0) return [];

    const dataWithColors = byService.map((item, index) => ({
      ...item,
      color: chartColors[index % chartColors.length],
    }));

    if (dataWithColors.length > 1) {
      const lastIndex = dataWithColors.length - 1;
      const firstColor = dataWithColors[0].color;
      const prevColor = dataWithColors[lastIndex - 1].color;

      if (
        dataWithColors[lastIndex].color === firstColor ||
        dataWithColors[lastIndex].color === prevColor
      ) {
        const availableColors = chartColors.filter(
          (color) => color !== firstColor && color !== prevColor,
        );

        dataWithColors[lastIndex] = {
          ...dataWithColors[lastIndex],
          color: availableColors[0],
        };
      }
    }

    return dataWithColors;
  }, [byService]);

  return (
    <View className={"gap-2 px-4"}>
      <Text text={servicesAndIncomeTitle} semiBold />
      <View className={"gap-8 items-center"}>
        <PieChart data={groupByServiceWithColors} pieSize={220} />
        <FlatList
          data={groupByServiceWithColors}
          renderItem={({ item }) => <ServiceDataCard serviceData={item} />}
          scrollEnabled={false}
          ItemSeparatorComponent={() => (
            <View className={"h-[1px] w-full bg-gray"} />
          )}
        />
      </View>
    </View>
  );
};

export default ServicesAndIncome;
