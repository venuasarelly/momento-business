import { View } from "react-native";
import { IStatisticsGroup } from "@/shared/models";
import UsersStatisticsCardWrapper from "./users-statistics-card-wrapper.component";
import BarChart from "./bar-chart.component";

interface Props {
  title: string;
  data: IStatisticsGroup[];
}

const BarChartCard = ({ title, data }: Props) => {
  return (
    <UsersStatisticsCardWrapper title={title}>
      <View className={"w-full items-center"}>
        <BarChart data={data} />
      </View>
    </UsersStatisticsCardWrapper>
  );
};

export default BarChartCard;
