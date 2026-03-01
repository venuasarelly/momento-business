import { FlatList, View } from "react-native";
import IconButton from "@/styles/buttons/icon-button.component";
import Tag from "@/styles/tag.component";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import EditIcon from "@/assets/icons/edit-icon.svg";
import { IAvailability } from "@/shared/types";
import constants from "../../login.constants";

const { dayTitle, closed } = constants;

interface Props {
  day: string;
  data: IAvailability | undefined;
  onEdit: () => void;
}

const DayCard = ({ day, data, onEdit }: Props) => {
  const openTagsList = !!data
    ? (() => {
        const activeTimes = data.time.filter((times) => !times._destroy);
        return activeTimes.length > 0
          ? activeTimes.map((times) => [times.start, times.end].join(" - "))
          : [closed];
      })()
    : [closed];

  return (
    <View className={"flex flex-row justify-between px-2 py-3"}>
      <View className={"flex gap-2"}>
        <Text text={dayTitle(day)} />
        <FlatList
          data={openTagsList}
          horizontal
          contentContainerClassName={"gap-2"}
          renderItem={({ item }) => (
            <Tag>
              <Text text={item} size={"text-xs"} />
            </Tag>
          )}
        />
      </View>
      <View>
        <IconButton Icon={EditIcon} color={colors.primary} onPress={onEdit} />
      </View>
    </View>
  );
};

export default DayCard;
