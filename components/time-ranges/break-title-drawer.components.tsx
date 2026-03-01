import { useEffect, useState } from "react";
import { TextInput, View, FlatList, Pressable } from "react-native";
import Drawer from "@/styles/drawer.component";
import InputField from "@/styles/input-fields/input-field.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import { Text, ETextColor } from "@/styles/text.component";
import sharedConstants from "@/shared/constants";
import constants from "./constants";
import shadows from "@/styles/theme/shadows";

const { add } = sharedConstants;
const { breakTitleDrawerTitle, exampleTitles, quickInputOptions } = constants;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (value: string) => void;
  title?: string;
}

const BreakTitleDrawer = ({ isOpen, onClose, onSave, title }: Props) => {
  const [value, setValue] = useState("");
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  useEffect(() => {
    title && setValue(title);
  }, [title]);

  useEffect(() => {
    if (!isOpen) {
      setValue("");
      setFocusedInputRef(undefined);
    }
  }, [isOpen]);

  const onSavePress = () => onSave(value);

  const onQuickInputPress = (text: string) => {
    setValue(text);
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={breakTitleDrawerTitle}
      focusedInputRef={focusedInputRef}
    >
      <View className={"py-4 gap-6"}>
        <InputField
          label={breakTitleDrawerTitle}
          onChange={setValue}
          value={value}
          multiline
          setFocusedInputRef={setFocusedInputRef}
        />
        <View className={"gap-3"}>
          <Text text={exampleTitles} semiBold size={"text-base"} />
          <FlatList
            data={quickInputOptions}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ direction: "ltr" }}
            inverted
            contentContainerClassName={"gap-3 px-4 mt-[5px] mb-[5px]"}
            renderItem={({ item }) => (
              <Pressable onPress={() => onQuickInputPress(item)}>
                <View
                  className={"items-center p-2 min-h-10 rounded-md px-4 bg-white"}
                  style={shadows.shadowSm}
                >
                  <Text
                    className={"text-sm"}
                    text={item}
                    color={ETextColor.DEFAULT}
                  />
                </View>
              </Pressable>
            )}
          />
        </View>
        <Button label={add} onPress={onSavePress} type={EButtonType.PRIMARY} />
      </View>
    </Drawer>
  );
};

export default BreakTitleDrawer;
