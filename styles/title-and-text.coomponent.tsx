import { ReactNode } from "react";
import { View } from "react-native";
import { Text, Title } from "./text.component";

interface Props {
  title: string;
  text: string | ReactNode;
}

const TitleAndText = ({ title, text }: Props) => {
  return (
    <View className={"flex items-center gap-4 w-full p-4"}>
      <Title text={title} />
      {typeof text === "string" ? <Text text={text} center /> : text}
    </View>
  );
};

export default TitleAndText;
