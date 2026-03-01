import { FlatList } from "react-native";
import { IItem } from "@/shared/types";
import FilterTag, { IFilterData } from "./filter-tag.component";

interface Props {
  setSelectedFilter: (filter?: IItem) => void;
  filters?: IItem[];
  selectedFilter?: IItem;
}

const FilterTagList = ({
  filters,
  setSelectedFilter,
  selectedFilter,
}: Props) => {
  const onPress = (filter?: IFilterData) => {
    setSelectedFilter(filter as IItem);
  };

  return (
    <FlatList
      data={filters}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ direction: "ltr" }}
      inverted
      contentContainerClassName={"px-4 py-2 gap-3 overflow-visible mb-4"}
      className={"overflow-y-visible"}
      renderItem={({ item }) => (
        <FilterTag
          {...item}
          isSelected={selectedFilter?.id === item.id}
          onPress={onPress}
        />
      )}
    />
  );
};

export default FilterTagList;
