import { useEffect, useState } from "react";
import { Pressable, TouchableOpacity, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import FilterTag from "@/styles/filters/filter-tag.component";
import { Text } from "@/styles/text.component";
import BackIcon from "@/assets/icons/back-icon.svg";
import { RootStackParamList } from "@/app/app";
import SwitchButton from "@/styles/buttons/switch-button.component";
import colors from "@/styles/theme/colors";
import constants from "./constants";
import { EClientInactivityInterval } from "@/shared/types";
import { useContactsStore } from "@/store/contacts.store";

const { timeFrameOptions } = constants;

const FilterClients = () => {
  const route = useRoute<RouteProp<RootStackParamList, "FilterClients">>();
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const [selectedServiceIds, setSelectedServiceIds] = useState<number[]>();
  const [selectedInactivityInterval, setSelectedInactivityInterval] =
    useState<EClientInactivityInterval>();
  const [isOneTimeOnly, setIsOneTimeOnly] = useState<boolean>();
  const [withActivePromotions, setWithActivePromotions] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const inactivity_interval = useContactsStore(
    (state) => state.filters.inactivity_interval,
  );
  const one_time_only = useContactsStore(
    (state) => state.filters.one_time_only,
  );
  const with_active_promotion = useContactsStore(
    (state) => state.filters.with_active_promotion,
  );
  const service_ids = useContactsStore((state) => state.filters.service_ids);
  const { setFilters, services, fetchServices } = useContactsStore();

  useEffect(() => {
    !services && fetchServices();
  }, []);

  useEffect(() => {
    setSelectedInactivityInterval(inactivity_interval);
    setIsOneTimeOnly(one_time_only);
    setWithActivePromotions(!!with_active_promotion);
    setSelectedServiceIds(service_ids);
  }, [inactivity_interval, one_time_only, with_active_promotion, service_ids]);

  const applyFilters = async () => {
    setSubmitLoading(true);
    await setFilters({
      inactivity_interval: selectedInactivityInterval,
      one_time_only: isOneTimeOnly || undefined,
      with_active_promotion: withActivePromotions,
      service_ids: selectedServiceIds,
    });
    setSubmitLoading(false);
    navigation.goBack();
  };

  const onServicePress = (id: number) => {
    const idIndex = selectedServiceIds?.findIndex(
      (currentId) => currentId === id,
    );

    if (idIndex === -1) {
      setSelectedServiceIds([...(selectedServiceIds || []), id]);
    } else if (idIndex !== undefined) {
      const newFilters = [...(selectedServiceIds || [])];
      newFilters.splice(idIndex, 1);
      setSelectedServiceIds(newFilters);
    } else {
      setSelectedServiceIds([id]);
    }
  };

  const onTimeFramePress = (value: EClientInactivityInterval) => () => {
    setSelectedInactivityInterval(
      selectedInactivityInterval === value ? undefined : value,
    );
  };

  const onbackPressed = () => {
    navigation.goBack();
  };

  const onClearFiltersPressed = () => {
    setSelectedInactivityInterval(undefined);
    setIsOneTimeOnly(undefined);
    setWithActivePromotions(false);
    setSelectedServiceIds([]);
  };

  return (
    <View className={"flex-1 bg-background"}>
      <SafeAreaView className={"px-4 pt-4"}>
        <View className={"flex-row justify-between w-full"}>
          <Pressable
            className={
              "rounded-full p-2 flex-row items-center justify-center gap-2"
            }
            onPress={onbackPressed}
          >
            <BackIcon color={colors.textPrimary} />
            <Text text={"סינון"} size={"text-[24px]"} bold />
          </Pressable>
          <Button
            label={"נקה בחירה"}
            onPress={onClearFiltersPressed}
            type={EButtonType.GHOST_PRIMARY}
            addButtonRowClasses={false}
          />
        </View>
      </SafeAreaView>
      <ScrollView
        className={"flex-1 px-4 pr-12"}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={true}
      >
        <View className={"gap-4 pt-4 pr-6"}>
          <Text text={"סינון לפי שירות"} size={"text-lg"} bold />
          <View className={"flex-wrap flex-row gap-2"}>
            {services?.map((service) => (
              <FilterTag
                key={service.id}
                id={service.id}
                name={service.name}
                isSelected={
                  !!selectedServiceIds
                    ? selectedServiceIds.includes(service.id)
                    : false
                }
                onPress={() => onServicePress(service.id)}
              />
            ))}
          </View>
          <View className={"h-[1px] bg-gray my-4"} />
          <Text text={"לא חזרו בתקופת זמן של"} size={"text-lg"} bold />
          <View>
            {timeFrameOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                onPress={onTimeFramePress(option.value)}
                className={"flex-row items-center gap-2 my-2"}
              >
                <View
                  className={`w-4 h-4 rounded-full border-[1px] border-black ${
                    selectedInactivityInterval === option.value
                      ? "bg-primary"
                      : "bg-transparent"
                  }`}
                />
                <Text text={option.label} />
              </TouchableOpacity>
            ))}
          </View>
          <View className={"h-[1px] bg-gray my-4"} />
          <View className={"flex-row items-center justify-between"}>
            <Text text={"לקוחות שביקרו פעם אחת"} size={"text-lg"} bold />
            <SwitchButton
              value={isOneTimeOnly}
              onValueChange={setIsOneTimeOnly}
            />
          </View>
          <View className={"h-[1px] bg-gray my-4"} />
          <View className={"flex-row items-center justify-between"}>
            <Text text={"לקוחות שקיבלו הטבה"} size={"text-lg"} bold />
            <SwitchButton
              value={withActivePromotions}
              onValueChange={setWithActivePromotions}
            />
          </View>
        </View>
      </ScrollView>
      <View className={"absolute bottom-0 left-0 right-0 p-4"}>
        <SafeAreaView edges={["bottom"]}>
          <Button
            label="החל"
            onPress={applyFilters}
            type={EButtonType.PRIMARY}
            loading={submitLoading}
          />
        </SafeAreaView>
      </View>
    </View>
  );
};

export default FilterClients;
