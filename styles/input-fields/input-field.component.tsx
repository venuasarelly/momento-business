import { useRef, useState } from "react";
import { KeyboardTypeOptions, TextInput } from "react-native";
import clsx from "clsx";
import colors from "@/styles/theme/colors";
import FieldWithLabel from "./field-with-label.component";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  isFocused?: boolean;
  error?: boolean;
  multiline?: boolean;
  className?: string;
  setFocusedInputRef?: React.Dispatch<
    React.SetStateAction<React.RefObject<TextInput> | undefined>
  >;
  keyboardType?: KeyboardTypeOptions;
}

const InputField = ({
  label,
  placeholder,
  value,
  onChange,
  isFocused: initFocus = false,
  error = false,
  multiline = false,
  className,
  setFocusedInputRef,
  keyboardType,
}: Props) => {
  const { textSecondary } = colors;
  const [isFocused, setIsFocused] = useState(initFocus);
  const inputRef = useRef<TextInput>(null);

  const onFocus = (focus: boolean) => () => {
    if (setFocusedInputRef) {
      focus ? setFocusedInputRef(inputRef) : setFocusedInputRef(undefined);
    }

    setIsFocused(focus);
  };

  const numberOfLines = !multiline ? 1 : undefined;

  return (
    <FieldWithLabel label={label} isFocused={isFocused} error={error}>
      <TextInput
        style={{ textAlign: "right" }}
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        onFocus={onFocus(true)}
        onBlur={onFocus(false)}
        placeholderTextColor={textSecondary}
        multiline={multiline}
        returnKeyType={"done"}
        submitBehavior={"blurAndSubmit"}
        className={clsx(
          "font-assistant focus:bg-grayBackground rtl p-2 rounded-md color-primary text-base focus-visible:outline-none border",
          !!value ? "bg-grayBackground" : "bg-transparent",
          error ? "border-error border-2" : "border-gray focus:border-primary",
          multiline && "min-h-36 max-h-36",
          className,
        )}
        ref={inputRef}
        numberOfLines={numberOfLines}
        textAlignVertical={multiline ? "top" : "center"}
        keyboardType={keyboardType}
      />
    </FieldWithLabel>
  );
};

export default InputField;
