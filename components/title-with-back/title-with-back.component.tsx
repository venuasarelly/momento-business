import { TouchableOpacity, View } from "react-native";
import BackIcon from "@/assets/icons/back-icon.svg";
import colors from "@/styles/theme/colors";
import { Text } from "@/styles/text.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import sharedConstants from "@/shared/constants";
import { ReactNode } from "react";

const { cancel } = sharedConstants;

interface Props {
  title: string;
  onBack: () => void;
  leftSideRender?: ReactNode;
}

const TitleWithBack = ({ title, onBack, leftSideRender }: Props) => {
  return (
    <View
      className={"flex flex-row items-center justify-between px-4 pt-2 mb-6"}
    >
      <TouchableOpacity
        onPress={onBack}
        className={"flex flex-row items-center gap-2"}
      >
        <BackIcon color={colors.textPrimary} />
        <Text text={title} semiBold size={"text-xl"} />
      </TouchableOpacity>
      {leftSideRender ?? (
        <Button
          label={cancel}
          onPress={onBack}
          type={EButtonType.GHOST_PRIMARY}
          addButtonRowClasses={false}
        />
      )}
    </View>
  );
};

export default TitleWithBack;
