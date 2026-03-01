import { useEffect, useState } from "react";
import { TextInput, View } from "react-native";
import clsx from "clsx";
import { SelectList } from "react-native-dropdown-select-list";
import tw from "tailwind-react-native-classnames";
import colors from "@/styles/theme/colors";
import constants from "@/shared/constants";
import FieldWithLabel from "./field-with-label.component";

const { phoneCodes } = constants;

interface Props {
  phone: string | undefined;
  onChangePhone: (phone: string) => void;
  isFocused?: boolean;
  inForm?: boolean;
  title?: string;
  initValue?: string;
}

const PhoneInput = ({
  phone,
  onChangePhone,
  isFocused: initFocus = true,
  inForm = false,
  title,
  initValue,
}: Props) => {
  const { grayBackground, textSecondary, white, gray, primary } = colors;
  const [isFocused, setIsFocused] = useState(initFocus);
  const [phoneCode, setPhoneCode] = useState<string>();
  const [defaultCode, setDefaultCode] = useState<(typeof phoneCodes)[0]>(
    phoneCodes[0],
  );
  const [phoneNumber, setPhoneNumber] = useState<string>("");

  useEffect(() => {
    if (initValue) {
      const initPhone = initValue?.replace(/\D/g, "");
      const initCode =
        initPhone.length > 10
          ? "0" + initPhone.substring(3, 5)
          : initPhone.substring(0, 3);
      setPhoneNumber(initPhone.slice(-7));
      setPhoneCode(initCode);
      setDefaultCode(
        phoneCodes.find((code) => code.value === initCode) ?? phoneCodes[0],
      );
    } else {
      setPhoneCode(phoneCodes[0].value);
      setDefaultCode(phoneCodes[0]);
    }
  }, [initValue]);

  const onPhoneNumberChange = (text: string) => {
    setPhoneNumber(text);
    onChangePhone(phoneCode + text);
  };

  const onPhoneCodeChange = () => {
    if (phoneCode?.toString().length !== 1) {
      onChangePhone(phoneCode! + phoneNumber!);
      setIsFocused(true);
    }
  };

  const bgColor = inForm
    ? isFocused || !!phone
      ? grayBackground
      : white
    : grayBackground;

  const content = (
    <View className={"flex flex-row gap-2 w-full"}>
      <TextInput
        value={phoneNumber ?? ""}
        onChangeText={onPhoneNumberChange}
        keyboardType={"numeric"}
        className={clsx(
          "p-2 rounded-md text-xl font-assistant flex-1 focus:bg-grayBackground",
          inForm
            ? isFocused
              ? "border border-primary bg-grayBackground color-primary"
              : "bg-white border border-gray color-primary"
            : "bg-grayBackground color-textSecondary",
          !!phone && "!bg-grayBackground",
        )}
        placeholder={"000 0000"}
        returnKeyType={"done"}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      <SelectList
        defaultOption={defaultCode}
        data={phoneCodes}
        setSelected={setPhoneCode}
        onSelect={onPhoneCodeChange}
        search={false}
        fontFamily={"assistant"}
        boxStyles={tw.style(`px-3 py-2 flex items-center`, {
          backgroundColor: bgColor,
          borderColor: inForm ? (isFocused ? primary : gray) : grayBackground,
        })}
        dropdownStyles={tw.style(
          `border-0 absolute z-10 w-full top-12 items-start`,
          { backgroundColor: bgColor },
        )}
        inputStyles={tw.style(`text-xl`, {
          color: inForm ? primary : textSecondary,
        })}
        dropdownTextStyles={tw.style(`text-xl`, { color: textSecondary })}
        save={"value"}
      />
    </View>
  );

  return title ? (
    <FieldWithLabel label={title} isFocused={isFocused}>
      {content}
    </FieldWithLabel>
  ) : (
    content
  );
};

export default PhoneInput;
