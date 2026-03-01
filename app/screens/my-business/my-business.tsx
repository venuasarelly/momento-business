import { useState } from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SettingsDrawer from "@/components/settings/settings-drawer.component";
import IconButton from "@/styles/buttons/icon-button.component";
import FilterTagList from "@/styles/filters/filter-tag-list.component";
import { Text } from "@/styles/text.component";
import SettingsIcon from "@/assets/icons/settings-icon.svg";
import BusinessPageView from "./business-page-view/business-page-view.component";
import constants from "./my-business.constants";
import GraphsTab from "./graphs-tab/graphs-tab.component";

const { manageBusiness, tabs } = constants;

const MyBusinessScreen = () => {
  const [selectedTab, setSelectedTab] = useState(tabs[0]);
  const [settingsDrawerOpen, setSettingsDrawerOpen] = useState(false);

  const openSettingsDrawer = () => setSettingsDrawerOpen(true);
  const closeSettingsDrawer = () => setSettingsDrawerOpen(false);

  const content = {
    [tabs[0].id]: <GraphsTab />,
    [tabs[1].id]: <BusinessPageView />,
  };

  return (
    <SafeAreaView className={"flex-1 gap-4 bg-background"}>
      <View className={"flex-row justify-between items-center px-4"}>
        <Text text={manageBusiness} size={"text-xxxl"} bold />
        <IconButton
          Icon={SettingsIcon}
          onPress={openSettingsDrawer}
          className={"bg-transparent m-0 p-0"}
        />
      </View>
      <FilterTagList
        filters={tabs}
        // @ts-ignore
        setSelectedFilter={setSelectedTab}
        selectedFilter={selectedTab}
      />
      {content[selectedTab.id]}
      <SettingsDrawer
        isOpen={settingsDrawerOpen}
        onClose={closeSettingsDrawer}
      />
    </SafeAreaView>
  );
};

export default MyBusinessScreen;
