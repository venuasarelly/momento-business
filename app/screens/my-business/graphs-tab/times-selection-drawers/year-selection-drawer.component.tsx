import { View } from "react-native";
import Drawer from "@/styles/drawer.component";
import { getYearsSince2025 } from "@/utils/helpers/date-helpers";
import constants from "../graphs-tab.constants";
import TimeSelectionList from "./time-selection-list.component";

const { selectYearTitle } = constants;
const data = getYearsSince2025();

interface Props {
  isOpen: boolean;
  onClose: () => void;
  selectedYear: number;
  setSelectedYear: (year: number) => void;
}

const YearSelectionDrawer = ({
  isOpen,
  onClose,
  selectedYear,
  setSelectedYear,
}: Props) => {
  const onSelectYear = (year: number | string) => () => {
    year !== selectedYear && setSelectedYear(year as number);
    onClose();
  };

  const getIsItemSelected = (item: string | number) => selectedYear === item;

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={selectYearTitle}>
      <View className={"py-4"}>
        <TimeSelectionList
          data={data}
          getIsSelected={getIsItemSelected}
          onSelect={onSelectYear}
        />
      </View>
    </Drawer>
  );
};

export default YearSelectionDrawer;
