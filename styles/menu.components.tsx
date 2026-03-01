import { FlatList, TouchableOpacity, View } from "react-native";
import { SvgProps } from "react-native-svg";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";

interface Props {
  items: { name: string; Icon: React.FC<SvgProps>; onPress: () => void }[];
}

const Menu = ({ items }: Props) => {
  return (
    <FlatList
      data={items}
      renderItem={({ item }) => {
        const { name, Icon, onPress } = item;

        return (
          <TouchableOpacity
            className={"flex-row gap-4 items-center px-2 py-3"}
            onPress={onPress}
            key={name}
          >
            <Icon color={colors.primary} />
            <Text text={name} />
          </TouchableOpacity>
        );
      }}
      className={"py-4"}
      ItemSeparatorComponent={() => (
        <View className={"h-[1px] w-full bg-grayBackground"} />
      )}
    />
  );
};

export default Menu;
