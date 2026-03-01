import { ReactNode, useEffect, useRef } from "react";
import {
  Modal,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
  Animated,
  Keyboard,
  Platform,
} from "react-native";
import clsx from "clsx";
import { ETextColor, Text, Title } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import Button, { EButtonType } from "./buttons/button.component";

const { close, cancel } = sharedConstants;
const isAndroid = Platform.OS === "android";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  top?: boolean;
  buttonText?: string;
  onPress?: () => void;
  closeButton?: boolean;
  cancelButton?: boolean;
  fullHeight?: boolean;
  focusedInputRef?: React.RefObject<TextInput>;
}

const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  top = false,
  buttonText,
  onPress,
  closeButton = true,
  cancelButton,
  fullHeight,
  focusedInputRef,
}: Props) => {
  const bottomOffset = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isAndroid) return;
    let keyboardHeight = 0;

    const showSub = Keyboard.addListener("keyboardDidShow", (e) => {
      keyboardHeight = e.endCoordinates.height;

      if (focusedInputRef?.current) {
        focusedInputRef.current.measureInWindow((x, y, width, height) => {
          const screenHeight = Dimensions.get("window").height;
          const visibleArea = screenHeight - keyboardHeight;
          const bottomOfInput = y + height;

          let shiftAmount = bottomOfInput - visibleArea + 40;

          if (shiftAmount > keyboardHeight) {
            shiftAmount = keyboardHeight;
          }

          if (bottomOfInput > visibleArea) {
            Animated.timing(bottomOffset, {
              toValue: shiftAmount,
              duration: 100,
              useNativeDriver: false,
            }).start();
          }
        });
      }
    });

    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(bottomOffset, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    });

    if (!focusedInputRef?.current) {
      bottomOffset.stopAnimation((currentValue) => {
        Animated.timing(bottomOffset, {
          toValue: 0,
          duration: 0,
          useNativeDriver: false,
        }).start();
      });
    }

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [focusedInputRef, isOpen]);

  return (
    <SafeAreaView>
      <Modal
        visible={isOpen}
        transparent
        statusBarTranslucent
        onRequestClose={onClose}
        className={"h-full"}
      >
        <View className={"flex-[1] justify-end h-full"}>
          <TouchableOpacity
            className={"flex-[1] bg-black opacity-50"}
            onPress={onClose}
          />
          <Animated.View
            style={{ marginBottom: bottomOffset }}
            className={clsx(
              "absolute w-full p-5 bg-white justify-between max-h-screen-safe overflow-scroll",
              top ? "top-0 rounded-b-3xl pt-8" : "bottom-0 rounded-t-3xl",
              fullHeight && "h-[90%]",
            )}
          >
            <SafeAreaView
              className={"flex-row gap-4 items-center justify-between"}
            >
              {title && <Title text={title} className={"flex-1"} />}
              {cancelButton && (
                <Button
                  label={cancel}
                  onPress={onClose}
                  type={EButtonType.GHOST}
                  addButtonRowClasses={false}
                />
              )}
              {closeButton && (
                <TouchableOpacity onPress={onPress ?? onClose}>
                  <Text
                    text={buttonText ?? close}
                    color={ETextColor.PRIMARY}
                    semiBold
                  />
                </TouchableOpacity>
              )}
            </SafeAreaView>
            {children}
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Drawer;
