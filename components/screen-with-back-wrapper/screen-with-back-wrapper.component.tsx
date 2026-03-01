import { ReactElement, ReactNode } from "react";
import {
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import TitleWithBack from "@/components/title-with-back/title-with-back.component";
import clsx from "clsx";

const isAndroid = Platform.OS === "android";

interface Props {
  title: string;
  onBack: () => void;
  children: ReactElement;
  leftSideRender?: ReactNode;
}

const ScreenWithBackWrapper = ({
  children,
  title,
  onBack,
  leftSideRender,
}: Props) => {
  return (
    <SafeAreaView
      className={clsx("bg-background flex-1", isAndroid ? "pt-4" : "p-4")}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <KeyboardAwareScrollView scrollEnabled={false}>
          <TitleWithBack
            title={title}
            onBack={onBack}
            leftSideRender={leftSideRender}
          />
          {children}
        </KeyboardAwareScrollView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default ScreenWithBackWrapper;
