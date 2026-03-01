import { Image, View } from "react-native";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import TitleAndText from "@/styles/title-and-text.coomponent";
import { ETextColor, Text } from "./text.component";

const LoginImage = require("@/assets/images/login-signup.png");

interface Props {
  title: string;
  subtitle: string;
  primaryButtonText?: string;
  defaultButtonText?: string;
  onPrimaryPress?: () => void;
  onDefaultPress?: () => void;
  bottomText?: string;
}

const LoginScreen = ({
  title,
  subtitle,
  primaryButtonText,
  defaultButtonText,
  onPrimaryPress,
  onDefaultPress,
  bottomText,
}: Props) => {
  return (
    <View className={"flex items-center justify-between h-full pt-40 px-4"}>
      <Image
        source={LoginImage}
        resizeMode={"contain"}
        className={"w-full h-80"}
      />
      <TitleAndText title={title} text={subtitle} />
      <View className={"py-4 w-full flex items-center gap-4"}>
        {onPrimaryPress && primaryButtonText && (
          <Button
            type={EButtonType.PRIMARY}
            label={primaryButtonText}
            onPress={onPrimaryPress}
          />
        )}
        {onDefaultPress && defaultButtonText && (
          <Button label={defaultButtonText} onPress={onDefaultPress} />
        )}
      </View>
      {bottomText && <Text text={bottomText} color={ETextColor.PRIMARY} />}
    </View>
  );
};

export default LoginScreen;
