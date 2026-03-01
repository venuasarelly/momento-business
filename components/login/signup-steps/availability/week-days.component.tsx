import clsx from "clsx";
import { FlatList, Pressable } from "react-native";
import CheckBox from "@/styles/checkbox.component";
import { Text } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import constants from "../../login.constants";

const { shortDaysHeb } = sharedConstants;
const { chooseAll } = constants;

interface Props {
  day: string;
  selectedDays: string[];
  setSelectedDays: React.Dispatch<React.SetStateAction<string[]>>;
}

const WeekDays = ({ day, selectedDays, setSelectedDays }: Props) => {
  const onChooseAllPress = () => {
    selectedDays.length === 7
      ? setSelectedDays([day])
      : setSelectedDays(shortDaysHeb);
  };

  const onSelectDay = (day: string, isDisabled: boolean) => () => {
    if (isDisabled) return;
    if (selectedDays.includes(day)) {
      const filteredDays = [...selectedDays].filter((item) => item !== day);
      setSelectedDays(filteredDays);
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  return (
    <>
      <FlatList
        data={shortDaysHeb}
        contentContainerClassName={"flex flex-row gap-2 w-full justify-between"}
        renderItem={({ item }) => {
          const isSelected = selectedDays.includes(item);
          const isDisabled = item === day;

          return (
            <Pressable
              className={clsx(
                "flex rounded-full border items-center justify-center h-10 w-10",
                isSelected && !isDisabled
                  ? "border-primary"
                  : "border-grayBackground",
                isDisabled && "bg-grayBackground",
              )}
              onPress={onSelectDay(item, isDisabled)}
            >
              <Text text={item} size={"text-xl"} />
            </Pressable>
          );
        }}
      />
      <CheckBox
        text={chooseAll}
        selected={selectedDays.length === 7}
        onPress={onChooseAllPress}
      />
    </>
  );
};

export default WeekDays;
