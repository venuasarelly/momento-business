import { View } from "react-native";
import { IStatistics } from "@/shared/models";
import constants from "../graphs-tab.constants";
import GainCard from "./gain-card.component";
import UsersStatistics from "./users-statistics.component";
import ServicesAndIncome from "./services-and-income.component";

const {} = constants;

interface Props {
  statistics: IStatistics;
  isMonthTab: boolean;
}

const Graphs = ({ statistics, isMonthTab }: Props) => {
  const { gain, growthRate, byService } = statistics;

  return (
    <View className={"gap-8"}>
      <GainCard isMonthTab={isMonthTab} gain={gain} growthRate={growthRate} />
      <UsersStatistics isMonthTab={isMonthTab} statistics={statistics} />
      <ServicesAndIncome byService={byService} />
    </View>
  );
};

export default Graphs;
