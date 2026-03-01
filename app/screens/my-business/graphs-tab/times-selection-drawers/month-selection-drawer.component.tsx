import { useEffect, useState } from "react";
import { TouchableOpacity, View } from "react-native";
import Drawer from "@/styles/drawer.component";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";
import ArrowIcon from "@/assets/icons/arrow-down-icon.svg";
import constants from "../graphs-tab.constants";
import TimeSelectionList from "./time-selection-list.component";

const { selectMonthTitle } = constants;
const { fullMonthNames } = sharedConstants;
const { textSecondary, disabled } = colors;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  selectedMonth: number;
  setSelectedMonth: (month: number) => void;
  selectedYear: number;
  setSelectedYear: (year: number) => void;
}

const MonthSelectionDrawer = ({
  isOpen,
  onClose,
  selectedMonth,
  setSelectedMonth,
  selectedYear,
  setSelectedYear,
}: Props) => {
  const [previewYear, setPreviewYear] = useState(selectedYear);

  useEffect(() => {
    setPreviewYear(selectedYear);
  }, [selectedYear, isOpen]);

  const onSelectMonth = (item: number | string, monthIndex: number) => () => {
    monthIndex !== selectedMonth && setSelectedMonth(monthIndex);
    previewYear !== selectedYear && setSelectedYear(previewYear);
  };

  const currentYear = new Date().getFullYear();
  const isPrevYearDisabled = previewYear <= 2025;
  const isNextYearDisabled = previewYear >= currentYear;

  const onChangeYear = (yearOffset: number) => () => {
    setPreviewYear(previewYear + yearOffset);
  };

  const getIsItemSelected = (item: string | number, index: number) =>
    selectedMonth === index && previewYear === selectedYear;

  const getIsItemDisabled = (index: number) => {
    const date = new Date();
    const currentYear = date.getFullYear();
    return (
      previewYear > currentYear ||
      (date.getMonth() < index && previewYear === currentYear)
    );
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={selectMonthTitle}>
      <View className={"py-4 gap-6"}>
        <TimeSelectionList
          data={fullMonthNames}
          getIsSelected={getIsItemSelected}
          onSelect={onSelectMonth}
          getIsDisabled={getIsItemDisabled}
          scrollEnabled={false}
        />
        <View className={"flex-row justify-between items-center"}>
          <TouchableOpacity
            onPress={onChangeYear(-1)}
            style={{ transform: [{ rotate: "-90deg" }] }}
            disabled={isPrevYearDisabled}
          >
            <ArrowIcon color={isPrevYearDisabled ? disabled : textSecondary} />
          </TouchableOpacity>
          <Text text={previewYear.toString()} bold />
          <TouchableOpacity
            onPress={onChangeYear(1)}
            style={{ transform: [{ rotate: "90deg" }] }}
            disabled={isNextYearDisabled}
          >
            <ArrowIcon color={isNextYearDisabled ? disabled : textSecondary} />
          </TouchableOpacity>
        </View>
      </View>
    </Drawer>
  );
};

export default MonthSelectionDrawer;
