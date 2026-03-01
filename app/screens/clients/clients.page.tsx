import { useEffect, useState } from "react";
import { Pressable, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/native";
import { Text } from "@/styles/text.component";
import FilterTag, { IFilterData } from "@/styles/filters/filter-tag.component";
import IconButton from "@/styles/buttons/icon-button.component";
import colors from "@/styles/theme/colors";
import SearchIcon from "@/assets/icons/search-icon.svg";
import FilterUnselectedIcon from "@/assets/icons/filter-unselected-icon.svg";
import FilterIcon from "@/assets/icons/filter-selected-icon.svg";
import SortArrowIcon from "@/assets/icons/sort-arrow-icon.svg";
import { RootStackParamList } from "@/app/app";
import { IContact } from "@/shared/models";
import routes from "@/shared/routes";
import ClientsList from "./clients-list.component";
import constants, { ISortOption } from "./constants";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import BottomSelect from "./bottom-select.component";
import { useLayoutStore } from "@/store/layout.store";
import { useContactsStore } from "@/store/contacts.store";
import { EClientFilterKey } from "@/shared/types";
import OptionsListDrawer from "@/styles/options-list-drawer.component";
import MarkAsUsedModal from "./mark-as-used-modal.components";
import patchPromotions from "@/utils/api/promotions/patch-promotions";
import SearchClientDrawer from "@/components/clients/search-client-drawer.component";

const { selectTitle, chooseAll, scopeFilters, sortOptions, sortByTitle } =
  constants;

const ClientsScreen = () => {
  const { setShowNavBar } = useLayoutStore();
  const {
    contacts,
    fetchContacts,
    setFilter,
    sort_by,
    sort_direction,
    setSortBy,
    setSortDirection,
  } = useContactsStore();
  const scope = useContactsStore((state) => state.filters.scope);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [isMultiSelection, setIsMultiSelection] = useState(false);
  const [sortDrawerOpen, setSortDrawerOpen] = useState(false);
  const [markAsUsedModalOpen, setMarkAsUsedModalOpen] = useState(false);
  const [searchDrawerOpen, setSearchDrawerOpen] = useState(false);
  const [selectedUsersIds, setSelectedUsersIds] = useState<number[]>([]);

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

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    setShowNavBar(!selectedUsersIds.length);

    return () => {
      setShowNavBar(true);
    };
  }, [selectedUsersIds]);
console.log("gorupss")
  const fetchData = async () => {
    await fetchContacts();
    setSelectedUsersIds([]);
    setIsMultiSelection(false);
  };

  const onClientClicked = (contact: IContact) => {
    navigation.navigate(routes.client, {
      contact,
      fetchContacts: fetchData,
    });
  };

  const onFilterClientsClicked = () => {
    navigation.navigate(routes.filterClients);
  };

  const onSearch = () => {
    setSearchDrawerOpen(true);
  };

  const onSelectClick = () => {
    const isSelect = !isMultiSelection;
    setIsMultiSelection(isSelect);
    !isSelect && setSelectedUsersIds([]);
  };

  const onAddGifts = () => {
    navigation.navigate(routes.sendPromotions, {
      userIds: selectedUsersIds,
      onSubmit: fetchData,
    });
  };

  const onChooseAll = () => {
    const userIds = contacts.map((contact) => contact.user.id);
    setSelectedUsersIds(userIds);
  };

  const onSelectUserId = (id: number) => {
    const idIndex = selectedUsersIds.findIndex((currentId) => currentId === id);
    if (idIndex === -1) {
      setSelectedUsersIds([...selectedUsersIds, id]);
    } else {
      const newUserIds = [...selectedUsersIds];
      newUserIds.splice(idIndex, 1);
      setSelectedUsersIds(newUserIds);
    }
  };

  const onSecondButtonPress = () => {
    if (!!with_active_promotion) {
      setMarkAsUsedModalOpen(true);
    } else {
      //TODO - delete selected users
    }
  };

  const closeMarkAsUsedModal = () => setMarkAsUsedModalOpen(false);

  const closeSearchDrawer = () => setSearchDrawerOpen(false);

  const onSelectClient = (client: IContact) => {
    onClientClicked(client);
  };

  const onMarkMultipleAsUsed = async () => {
    try {
      const selectedUsersPromotions = selectedUsersIds
        .map(
          (id) =>
            contacts.find((contact) => contact.user.id === id)?.user
              .promotions[0].id,
        )
        .filter(Boolean);

      await patchPromotions({
        promotion_ids: selectedUsersPromotions as number[],
        is_used: true,
      });
      await fetchData();
    } catch (error) {
      console.error("error", error);
    }
  };

  const onScopePress = (filter?: IFilterData) => {
    filter && setFilter(EClientFilterKey.SCOPE, filter.id);
  };

  const onOpenSortDrawer = () => setSortDrawerOpen(true);

  const onCloseSortDrawer = () => setSortDrawerOpen(false);

  const getIsSortSelected = (sort: ISortOption) => {
    return sort_by === sort.sortBy && sort_direction === sort.sortDirection;
  };

  const setSelectedSort = (sort: ISortOption) => {
    const { sortBy, sortDirection } = sort;
    setSortBy(sortBy);
    setSortDirection(sortDirection);
  };

  const selectedSort = sortOptions.find(getIsSortSelected);

  const hasFilters =
    inactivity_interval ||
    one_time_only ||
    with_active_promotion ||
    !!service_ids?.length;

  return (
    <View className={"flex h-full bg-background relative "}>
      <View className={"flex h-full pt-4"}>
        <SafeAreaView>
          <View className={"flex-row justify-between w-full px-4"}>
            <Text text={"לקוחות"} bold size={"text-xxxl"} />
            <View className={"flex-row items-center space-x-3"}>
              <FilterTag
                name={selectTitle}
                onPress={onSelectClick}
                isSelected={isMultiSelection}
                bgColor={"bg-grayBackground"}
                addShadow={false}
                id={1}
              />
              <Pressable
                className={"rounded-full p-2 flex items-center justify-center"}
                onPress={onSearch}
              >
                <SearchIcon color={colors.textPrimary} />
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
        <View className={"flex-row  items-center mt-4 justify-between px-4"}>
          <View className={"flex-row gap-2"}>
            {scopeFilters.map((filter) => (
              <FilterTag
                key={filter.id}
                name={filter.name}
                onPress={onScopePress}
                isSelected={filter.id === scope}
                id={filter.id}
                disabled={isMultiSelection}
              />
            ))}
          </View>
          <IconButton
            onPress={onFilterClientsClicked}
            Icon={hasFilters ? FilterIcon : FilterUnselectedIcon}
            disabled={isMultiSelection}
          />
        </View>
        {contacts.length > 0 && (
          <View className={"flex-row justify-between items-center my-4 px-4"}>
            <Pressable
              className={"flex-row items-center gap-2"}
              onPress={onOpenSortDrawer}
            >
              <Text text={selectedSort?.name || ""} bold />
              <SortArrowIcon />
            </Pressable>
            {isMultiSelection && (
              <Button
                label={chooseAll}
                onPress={onChooseAll}
                type={EButtonType.GHOST_PRIMARY}
                addButtonRowClasses={false}
              />
            )}
          </View>
        )}
        <ClientsList
          contacts={contacts}
          onContactSelected={onClientClicked}
          fetchContacts={fetchData}
          selectedUsersIds={selectedUsersIds}
          onSelectUserId={onSelectUserId}
          isMultiSelection={isMultiSelection}
        />
      </View>
      {!!selectedUsersIds.length && (
        <BottomSelect
          selectedAmount={selectedUsersIds.length}
          isPromotionsView={!!with_active_promotion}
          onAddGift={onAddGifts}
          onSecondButtonPress={onSecondButtonPress}
        />
      )}
      <OptionsListDrawer
        open={sortDrawerOpen}
        options={sortOptions}
        onClose={onCloseSortDrawer}
        setSelectedOption={setSelectedSort}
        title={sortByTitle}
        getIsSelected={getIsSortSelected}
        top
      />
      <MarkAsUsedModal
        count={selectedUsersIds.length}
        visible={markAsUsedModalOpen}
        onClose={closeMarkAsUsedModal}
        onMarkAsUsed={onMarkMultipleAsUsed}
      />
      <SearchClientDrawer
        open={searchDrawerOpen}
        onClose={closeSearchDrawer}
        onSelectClient={onSelectClient}
      />
    </View>
  );
};

export default ClientsScreen;
