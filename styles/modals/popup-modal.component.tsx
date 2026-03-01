import { ReactNode } from "react";
import { Modal, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import clsx from "clsx";
import { ETextColor, Text } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";

const { PRIMARY } = ETextColor;
const { close } = sharedConstants;

interface Props {
  title: string;
  visible: boolean;
  onClose?: () => void;
  children: ReactNode;
}

const PopupModal = ({ title, visible, onClose, children }: Props) => {
  return (
    <Modal visible={visible} transparent>
      <View className={"flex-1 bg-black/20 justify-center items-center"}>
        <SafeAreaView className={"w-4/5 bg-white rounded-2xl p-5 shadow-md"}>
          <View className={"flex-row gap-4 justify-between items-center mb-4"}>
            <Text
              text={title}
              bold
              size={"text-xl"}
              className={clsx("flex-1", !onClose && "text-center")}
            />
            {onClose && (
              <TouchableOpacity onPress={onClose}>
                <Text text={close} color={PRIMARY} semiBold />
              </TouchableOpacity>
            )}
          </View>
          {children}
        </SafeAreaView>
      </View>
    </Modal>
  );
};

export default PopupModal;
