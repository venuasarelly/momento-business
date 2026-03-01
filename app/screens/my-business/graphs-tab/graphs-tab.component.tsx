import { useEffect, useState } from "react";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { Text } from "@/styles/text.component";
import FilterTag, { IFilterData } from "@/styles/filters/filter-tag.component";
import { IItem } from "@/shared/types";
import ArrowDownIcon from "@/assets/icons/arrow-down-icon.svg";
import colors from "@/styles/theme/colors";
import sharedConstants from "@/shared/constants";
import constants from "./graphs-tab.constants";
import MonthSelectionDrawer from "./times-selection-drawers/month-selection-drawer.component";
import YearSelectionDrawer from "./times-selection-drawers/year-selection-drawer.component";
import { IStatistics } from "@/shared/models";
import Graphs from "./graphs/graphs.component";
import getStatistics from "@/utils/api/statistics/get-statistics";

const { dataPreviewTitle, previewSwitchTags } = constants;
const { fullMonthNames } = sharedConstants;
const monthTab = previewSwitchTags[0];

const GraphsTab = () => {
  const [selectedPreviewTag, setSelectedPreviewTag] = useState(monthTab);
  const [monthSelectionDrawerOpen, setMonthSelectionDrawerOpen] =
    useState(false);
  const [yearSelectionDrawerOpen, setYearSelectionDrawerOpen] = useState(false);
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth());
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  const [statistics, setStatistics] = useState<IStatistics>();

  useEffect(() => {
    getStatistics({
      month: isMonthTab ? selectedMonth + 1 : undefined,
      year: selectedYear,
    }).then(setStatistics);
  }, [selectedYear, selectedMonth, selectedPreviewTag]);

  const onPreviewSwitch = (tag?: IFilterData) => {
    tag && setSelectedPreviewTag(tag as IItem);
  };

  const closeMonthSelectionDrawer = () => setMonthSelectionDrawerOpen(false);
  const closeYearSelectionDrawer = () => setYearSelectionDrawerOpen(false);

  const isMonthTab = selectedPreviewTag.id === monthTab.id;
  const selectDateTitle = `${
    isMonthTab ? `${fullMonthNames[selectedMonth]} ` : ""
  }${selectedYear}`;

  const onSelectTimeDropdownClick = () => {
    isMonthTab
      ? setMonthSelectionDrawerOpen(true)
      : setYearSelectionDrawerOpen(true);
  };

  return (
    <ScrollView>
      <View className={"gap-8 pb-24"}>
        <View className={"gap-2 px-4"}>
          <Text text={dataPreviewTitle} semiBold />
          <View className={"flex-row gap-2"}>
            <View
              className={
                "flex-row items-center justify-center gap-1 bg-grayBackground p-1 rounded-full"
              }
            >
              {previewSwitchTags.map((tag) => (
                <FilterTag
                  {...tag}
                  isSelected={selectedPreviewTag.id === tag.id}
                  onPress={onPreviewSwitch}
                  key={tag.id}
                  bgColor={"bg-transparent"}
                  inverted
                />
              ))}
            </View>
            <TouchableOpacity
              className={
                "flex-row items-center gap-2 self-start py-1 px-3 rounded-3xl"
              }
              onPress={onSelectTimeDropdownClick}
            >
              <Text text={selectDateTitle} semiBold />
              <ArrowDownIcon color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>
        {statistics && (
          <Graphs statistics={statistics} isMonthTab={isMonthTab} />
        )}
      </View>
      <MonthSelectionDrawer
        isOpen={monthSelectionDrawerOpen}
        onClose={closeMonthSelectionDrawer}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
        setSelectedMonth={setSelectedMonth}
        setSelectedYear={setSelectedYear}
      />
      <YearSelectionDrawer
        isOpen={yearSelectionDrawerOpen}
        onClose={closeYearSelectionDrawer}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
      />
    </ScrollView>
  );
};

export default GraphsTab;
