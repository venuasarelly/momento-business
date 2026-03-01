import { useMemo } from "react";
import { FlatList, View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import { IStatisticsGroup, IStatistics } from "@/shared/models";
import colors from "@/styles/theme/colors";
import PieChartCard, {
  IExtendedStatisticsGroup,
} from "./pie-chart-card.component";
import constants from "../graphs-tab.constants";
import BarChartCard from "./bar-chart-card.component";

const {
  usersTotalTitle,
  userTypeChartTitle,
  userGenderChartTitle,
  userAgeChartTitle,
  userDistrictChartTitle,
} = constants;
const { PRIMARY } = ETextColor;

const { chartMagenta, chartBlue, chartLightOrange } = colors;
const colorPalette = [chartMagenta, chartBlue, chartLightOrange];

interface Props {
  isMonthTab: boolean;
  statistics: IStatistics;
}

const UsersStatistics = ({ isMonthTab, statistics }: Props) => {
  const { byType, byAge, byGender, byDistrict, totalClients } = statistics;

  const generateChartData = (
    data: IStatisticsGroup[],
    colorPalette: string[],
  ) => {
    return data.map((groupData, index) => ({
      ...groupData,
      title: groupData.group,
      color: colorPalette[index % colorPalette.length],
    }));
  };

  const ageGroupData = useMemo(
    () => generateChartData(byType, colorPalette),
    [byType],
  );
  const genderGroupData = useMemo(
    () => generateChartData(byGender, colorPalette),
    [byGender],
  );

  const chartsData = useMemo(
    () => [
      { title: userTypeChartTitle, data: ageGroupData, isPieChart: true },
      { title: userAgeChartTitle, data: byAge, isPieChart: false },
      { title: userGenderChartTitle, data: genderGroupData, isPieChart: true },
      {
        title: userDistrictChartTitle,
        data: byDistrict,
        isPieChart: false,
      },
    ],
    [ageGroupData, genderGroupData, byAge, byDistrict],
  );

  return (
    <View className={"gap-4"}>
      <View
        className={
          "flex-row items-center justify-between mx-4 p-2 border-b-[1px] border-gray"
        }
      >
        <Text text={usersTotalTitle(isMonthTab)} semiBold />
        <Text
          text={totalClients.toString()}
          bold
          color={PRIMARY}
          size={"text-4xl"}
        />
      </View>
      <FlatList
        data={chartsData}
        horizontal
        className={"overflow-visible"}
        contentContainerClassName={"gap-4 px-4"}
        style={{ direction: "ltr" }}
        inverted
        renderItem={({ item }) => {
          const { isPieChart, data, title } = item;

          return isPieChart ? (
            <PieChartCard
              title={title}
              data={data as IExtendedStatisticsGroup[]}
            />
          ) : (
            <BarChartCard title={title} data={data} />
          );
        }}
      />
    </View>
  );
};

export default UsersStatistics;
