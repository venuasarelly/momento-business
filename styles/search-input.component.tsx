import { useRef, useState, forwardRef, useImperativeHandle } from "react";
import {
  TextInput,
  TextInputProps,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import SearchIcon from "@/assets/icons/search-icon.svg";
import colors from "./theme/colors";

const { primary, textSecondary } = colors;

export interface ISearchInputProps extends TextInputProps {
  containerCN?: string;
  inputCN?: string;
  onPress?: () => void;
}

const SearchInput = forwardRef<TextInput, ISearchInputProps>(({
  containerCN,
  inputCN,
  onPress,
  ...textInputProps
}, ref) => {
  const inputRef = useRef<TextInput>(null);
  
  useImperativeHandle(ref, () => inputRef.current as TextInput);
  const [isFocused, setIsFocused] = useState(false);

  const handlePress = () => {
    onPress ? onPress() : inputRef.current?.focus();
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  const inputProps = {
    ref: inputRef,
    className: `font-assistant flex-1 h-full w-full text-right text-center-vertical writing-rtl text-textSecondary outline-none focus:outline-none border-none focus:border-none ${
      inputCN ?? ""
    }`,
    placeholderTextColor: textSecondary,
    editable: !onPress,
    onFocus: handleFocus,
    onBlur: handleBlur,
    ...textInputProps,
  };

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <View
        className={`flex flex-1 flex-row gap-3 items-center p-3 h-full rounded-lg ${
          isFocused ? `border-primary` : `border-gray`
        } border-[1px] ${containerCN ?? ""}`}
      >
        <TextInput
          {...inputProps}
          onPress={handlePress}
          returnKeyType={"done"}
        />
        <SearchIcon color={isFocused ? primary : textSecondary} />
      </View>
    </TouchableWithoutFeedback>
  );
});

SearchInput.displayName = "SearchInput";

export default SearchInput;
