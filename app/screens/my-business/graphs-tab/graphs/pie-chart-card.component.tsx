import { FlatList, View } from "react-native";
import clsx from "clsx";
import { IStatisticsGroup } from "@/shared/models";
import { Text } from "@/styles/text.component";
import UsersStatisticsCardWrapper from "./users-statistics-card-wrapper.component";
import PieChart from "./pie-chart.component";

export interface IExtendedStatisticsGroup extends IStatisticsGroup {
  title?: string;
  color: string;
}

interface Props {
  title: string;
  data: IExtendedStatisticsGroup[];
}

const PieChartCard = ({ title, data }: Props) => {
  const totalPercentage = data.reduce((sum, item) => sum + item.percentage, 0);
  const hasData = data.length > 0 && totalPercentage > 0;

  return (
    <UsersStatisticsCardWrapper title={title}>
      <View className={"flex-row items-center justify-between gap-2 relative"}>
        <PieChart data={data} />
        <FlatList
          data={data}
          renderItem={({ item }) => {
            const { title, color, total, group } = item;
            return (
              <View
                key={title}
                className={clsx("flex-row items-center gap-2 self-end", {
                  "opacity-40": !hasData,
                })}
              >
                <Text text={`${total} ${title || group}`} />
                <View
                  className={"w-2.5 h-2.5 rounded-full"}
                  style={{ backgroundColor: color }}
                />
              </View>
            );
          }}
          contentContainerClassName={"gap-2"}
          scrollEnabled={false}
        />
      </View>
    </UsersStatisticsCardWrapper>
  );
};

export default PieChartCard;
