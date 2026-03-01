import { View, Dimensions, ScrollView } from "react-native";
import { Text, Title } from "@/styles/text.component";
import { ReactNode } from "react";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import sharedConstants from "@/shared/constants";
import constants from "./constants";

const { back, next } = sharedConstants;
const { finishAndSend } = constants;

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  step: number;
  isNextDisabled: boolean;
  onBack?: () => void;
  onNext: () => void;
}

const PromotionsStepWrapper = ({
  title,
  subtitle,
  children,
  step,
  isNextDisabled,
  onBack,
  onNext,
}: Props) => {
  const isFirstStep = step === 1;
  const screenHeight = Dimensions.get("window").height;
  const contentHeight = screenHeight - 400;

  return (
    <View className={"flex-1 justify-between"}>
      <View className={"gap-2 items-center"}>
        <Title text={title} />
        <Text text={subtitle} center />
      </View>
      <ScrollView style={{ height: contentHeight, marginVertical: 24 }}>
        {children}
      </ScrollView>
      <View className={"flex-row gap-4 w-full px-4"}>
        <Button
          label={back}
          onPress={() => onBack?.()}
          buttonsRow
          disabled={isFirstStep}
        />
        <Button
          label={isFirstStep ? next : finishAndSend}
          type={EButtonType.PRIMARY}
          onPress={onNext}
          buttonsRow
          disabled={isNextDisabled}
        />
      </View>
    </View>
  );
};

export default PromotionsStepWrapper;
