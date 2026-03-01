import { useEffect, useMemo, useState, useCallback } from "react";
import { Platform, View, TextInput } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import moment from "moment";
import ArrowDownIcon from "@/assets/icons/arrow-down-icon.svg";
import CalendarIcon from "@/assets/icons/calendar-icon.svg";
import { ELoginModalType, useLoginStore } from "@/store/login.store";
import { useUserStore } from "@/store/user.store";
import { EGender, IUserRequest } from "@/shared/types";
import TitleAndText from "@/styles/title-and-text.coomponent";
import InputField from "@/styles/input-fields/input-field.component";
import DrawerField from "@/styles/input-fields/drawer-field.component";
import colors from "@/styles/theme/colors";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import PickerModal from "@/styles/input-fields/picker-modal.component";
import debounce from "@/utils/debounce";
import patchUser from "@/utils/api/users/patch-user";
import constants from "../login.constants";
import GenderPicker from "./gender-picker.component";

const { textPrimary, textSecondary, white } = colors;

const {
  signup,
  someDetails,
  detailsText,
  nameField,
  birthdayField,
  genderField,
  emailField,
  totalSteps,
  male,
  female,
  other,
} = constants;

export enum EPickerType {
  DATE = "birthday",
  GENDER = "gender",
}

const DetailsStep = () => {
  const { setLoginModal } = useLoginStore();
  const { user, setUser } = useUserStore();
  const [modalType, setModalType] = useState<EPickerType | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [tempDate, setTempDate] = useState<number | null>(null);
  const [emailError, setEmailError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [signupRequest, setSignupRequest] = useState<IUserRequest>();
  const [focusedInputRef, setFocusedInputRef] = useState<
    React.RefObject<TextInput> | undefined
  >();

  const onFieldChange = (field: string) => (text: string) => {
    setSignupRequest({ ...signupRequest, [field]: text });
    setFocusedField(field);
    setError(false);
  };

  const onIOSDateChange = (e: DateTimePickerEvent) => {
    setTempDate(e.nativeEvent.timestamp);
  };

  const onAndroidDateChange = (e: DateTimePickerEvent) => {
    if (e.type === "set") {
      setTempDate(e.nativeEvent.timestamp);
      onSaveDateAndroid(e.nativeEvent.timestamp);
    } else if (e.type === "dismissed") {
      onCloseModal();
    }
  };

  const onDateChange = Platform.OS === "ios" ? onIOSDateChange : onAndroidDateChange;

  const onTriggerModal = (type: EPickerType) => () => {
    setModalType(type);
    setFocusedField(type);
    setError(false);
  };

  const onCloseModal = () => {
    setModalType(null);
    setFocusedField(null);
  };

  const onNextClick = async () => {
    return signupRequest
      ? (setLoading(true),
        patchUser(signupRequest)
          .then((res) => {
            setLoginModal(ELoginModalType.BUSINESS_DETAILS);
            setUser(res);
          })
          .catch(() => setError(true))
          .finally(() => setLoading(false)))
      : setLoginModal(ELoginModalType.BUSINESS_DETAILS);
  };

  const onSaveDateIOS = useCallback(() => {
    if (tempDate) {
      setSignupRequest((prev) => ({
        ...prev,
        [birthdayField.key]: new Date(tempDate).toISOString(),
      }));
      onCloseModal();
    }
  }, [tempDate]);

  const onSaveDateAndroid = useCallback((timestamp: number) => {
    setSignupRequest((prev) => ({
      ...prev,
      [birthdayField.key]: new Date(timestamp).toISOString(),
    }));
    onCloseModal();
  }, []);

  const emailValue = signupRequest?.email ?? user?.email;
  const matcher =
    /^[a-zA-Z]([.]?([a-zA-Z0-9_-]+)*)?@([a-zA-Z0-9\-_]+\.)+[a-zA-Z]{2,4}$/;

  const onEmailChange = useMemo(
    () =>
      debounce((email: string) =>
        setEmailError(!!email && !matcher.test(email)),
      ),
    [setEmailError],
  );

  useEffect(() => {
    onEmailChange(emailValue);
    setError(false);
  }, [emailValue]);

  useEffect(() => {
    if (modalType === EPickerType.DATE) {
      const birthDate = signupRequest?.birth_date ?? user?.birth_date;
      setTempDate(
        birthDate ? new Date(birthDate as string).getTime() : new Date().getTime(),
      );
    } else if (modalType === null && Platform.OS === "ios") {
      const birthDate = signupRequest?.birth_date ?? user?.birth_date;
      setTempDate(
        birthDate ? new Date(birthDate as string).getTime() : new Date().getTime(),
      );
    }
  }, [modalType]);

  const isGenderFocused = focusedField === EPickerType.GENDER;
  const isNextDisabled =
    (!signupRequest?.user_name && !user?.user_name) ||
    (!signupRequest?.gender && !user?.gender) ||
    (!signupRequest?.birth_date && !user?.birth_date) ||
    !emailValue ||
    emailError;
  const birthDateValue =
    (signupRequest?.[birthdayField.key] as string) ?? user?.birth_date;
  const birthDate = birthDateValue
    ? moment(birthDateValue).format("DD-MM-YYYY")
    : "";
  const genderValue =
    (signupRequest?.[genderField.key] as string) ?? user?.gender ?? "";
  const gender = genderValue
    ? genderValue === EGender.FEMALE
      ? female
      : genderValue === EGender.MALE
      ? male
      : genderValue === EGender.OTHER
      ? other
      : ""
    : "";
  const isDatePickerOpen = modalType === EPickerType.DATE;

  return (
    <StepWrapper
      text={signup}
      stepNumber={3}
      totalSteps={totalSteps}
      onNext={onNextClick}
      isNextDisabled={isNextDisabled}
      isNextLoading={loading}
      error={error}
    >
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={20}
        keyboardShouldPersistTaps={"handled"}
        style={{ width: '100%' }}
        contentContainerStyle={{ flexGrow: 1, width: '100%' }}
      >
        <View className={"flex items-center gap-8 w-full pb-10"}>
          <TitleAndText title={someDetails} text={detailsText} />
          <InputField
            label={nameField.label}
            value={
              (signupRequest?.[nameField.key] as string) ??
              user?.user_name ??
              ""
            }
            onChange={onFieldChange(nameField.key)}
            placeholder={nameField.placeholder}
            isFocused={focusedField === nameField.key}
            setFocusedInputRef={setFocusedInputRef}
          />
          <DrawerField
            label={birthdayField.label}
            value={birthDate}
            onChange={onTriggerModal(EPickerType.DATE)}
            placeholder={birthdayField.placeholder}
            isFocused={focusedField === EPickerType.DATE}
            icon={<CalendarIcon color={textSecondary} />}
            key={"c" + focusedField + birthDate}
          />
          <DrawerField
            label={genderField.label}
            value={gender}
            onChange={onTriggerModal(EPickerType.GENDER)}
            placeholder={genderField.placeholder}
            isFocused={isGenderFocused}
            key={"g" + focusedField}
            icon={
              <ArrowDownIcon
                style={{
                  transform: isGenderFocused ? [{ rotate: "180deg" }] : "",
                }}
                color={textSecondary}
              />
            }
          />
          <InputField
            label={emailField.label}
            value={
              (signupRequest?.[emailField.key] as string) ?? user?.email ?? ""
            }
            onChange={onFieldChange(emailField.key)}
            placeholder={emailField.placeholder}
            isFocused={focusedField === emailField.key}
            error={emailError}
            setFocusedInputRef={setFocusedInputRef}
          />
          <PickerModal
            isOpen={!!modalType}
            onClose={onCloseModal}
            onSave={onSaveDateIOS}
            isDate={isDatePickerOpen}
            title={isDatePickerOpen ? birthdayField.label : genderField.label}
          >
            {isDatePickerOpen ? (
              <DateTimePicker
                value={tempDate ? new Date(tempDate) : new Date()}
                display={"spinner"}
                locale={"he-IL"}
                mode={"date"}
                textColor={textPrimary}
                onChange={onDateChange}
              />
            ) : (
              <GenderPicker
                selectedGender={genderValue}
                onChange={onFieldChange(genderField.key)}
                onClose={onCloseModal}
              />
            )}
          </PickerModal>
        </View>
      </KeyboardAwareScrollView>
    </StepWrapper>
  );
};

export default DetailsStep;
