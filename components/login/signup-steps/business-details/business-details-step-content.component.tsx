import { useState, useEffect, useRef } from "react";
import { TextInput, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
// import MapView, { Marker } from "react-native-maps";
import InputField from "@/styles/input-fields/input-field.component";
import DrawerField from "@/styles/input-fields/drawer-field.component";
import PhoneInput from "@/styles/input-fields/phone-input.component";
import colors from "@/styles/theme/colors";
import { useUserStore } from "@/store/user.store";
import { IAddress, IUserRequest } from "@/shared/types";
import SearchIcon from "@/assets/icons/search-icon.svg";
import EditIcon from "@/assets/icons/edit-icon.svg";
import constants from "../../login.constants";
import PickerModal from "../../../../styles/input-fields/picker-modal.component";
import CreateAddress from "../address/create-address.component";

const {
  businessNameField,
  phoneField,
  addressField,
  descriptionField,
  notesField,
} = constants;

interface IRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

interface Props {
  signupRequest: IUserRequest | undefined;
  setSignupRequest: React.Dispatch<
    React.SetStateAction<IUserRequest | undefined>
  >;
  setError: React.Dispatch<React.SetStateAction<boolean>>;
  setFocusedInputRef?: React.Dispatch<
    React.SetStateAction<React.RefObject<TextInput> | undefined>
  >;
}

const BusinessDetailsStepContent = ({
  signupRequest,
  setSignupRequest,
  setError,
  setFocusedInputRef,
}: Props) => {
  const { user } = useUserStore();
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  // const [region, setRegion] = useState<IRegion>();
  // const mapRef = useRef<MapView | null>(null);

  const addressInfo = signupRequest?.address ?? user?.address;

  useEffect(() => {
    if (addressInfo) {
      const newRegion = {
        latitude: +addressInfo.latitude,
        longitude: +addressInfo.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      };
      // setRegion(newRegion);

      // if (mapRef.current) {
      //   mapRef.current.animateToRegion(newRegion, 1000);
      // }
    }
  }, [addressInfo]);

  const onFieldChange = (field: string) => (value: string | IAddress) => {
    setSignupRequest({ ...signupRequest, [field]: value });
    setFocusedField(field);
    setError(false);
  };

  const openAddress = () => {
    setIsAddressOpen(true);
    setFocusedField("address");
  };

  const onAddressSave = (value: string | IAddress) => {
    onFieldChange("address")(value);
    onCloseModal();
  };

  const onCloseModal = () => {
    setIsAddressOpen(false);
    setFocusedField(null);
  };

  const isPhoneFocused = focusedField === phoneField.key;
  const addressValue = addressInfo?.address;

  return (
    <KeyboardAwareScrollView
      enableOnAndroid={true}
      extraScrollHeight={20}
      keyboardShouldPersistTaps={"handled"}
      style={{ width: '100%' }}
      contentContainerStyle={{ flexGrow: 1, width: '100%' }}
    >
      <View className={"flex gap-4 pb-10 w-full"}>
        <InputField
          label={businessNameField.label}
          value={
            (signupRequest?.[businessNameField.key] as string) ??
            user?.name ??
            ""
          }
          onChange={onFieldChange(businessNameField.key)}
          placeholder={businessNameField.placeholder}
          isFocused={focusedField === businessNameField.key}
          setFocusedInputRef={setFocusedInputRef}
        />
        <PhoneInput
          phone={signupRequest?.display_phone ?? user?.display_phone}
          onChangePhone={onFieldChange(phoneField.key)}
          isFocused={isPhoneFocused}
          inForm
          title={phoneField.label}
          initValue={user?.display_phone ?? ""}
        />
        <DrawerField
          label={addressField.label}
          value={addressValue ?? ""}
          onChange={openAddress}
          placeholder={addressField.placeholder}
          isFocused={focusedField === "address"}
          icon={
            addressValue ? (
              <EditIcon />
            ) : (
              <SearchIcon color={colors.textSecondary} />
            )
          }
          key={"a" + focusedField}
        />
        <PickerModal
          isOpen={isAddressOpen}
          onClose={onCloseModal}
          title={addressField.label}
        >
          {isAddressOpen && (
            <CreateAddress address={addressInfo} onSave={onAddressSave} />
          )}
        </PickerModal>
        {/* {region && (
          <View className={"h-48 w-full rounded-lg overflow-hidden"}>
            <MapView
              ref={mapRef}
              style={{ flex: 1 }}
              region={region}
              scrollEnabled={false}
              zoomEnabled={false}
            >
              <Marker
                coordinate={{
                  latitude: region.latitude,
                  longitude: region.longitude,
                }}
                title={addressValue}
              />
            </MapView>
          </View>
        )} */}
        <InputField
          label={descriptionField.label}
          value={
            (signupRequest?.[descriptionField.key] as string) ??
            user?.description ??
            ""
          }
          onChange={onFieldChange(descriptionField.key)}
          placeholder={descriptionField.placeholder}
          isFocused={focusedField === descriptionField.key}
          multiline
          setFocusedInputRef={setFocusedInputRef}
        />
        <InputField
          label={notesField.label}
          value={
            (signupRequest?.[notesField.key] as string) ?? user?.notes ?? ""
          }
          onChange={onFieldChange(notesField.key)}
          placeholder={notesField.placeholder}
          isFocused={focusedField === notesField.key}
          multiline
          setFocusedInputRef={setFocusedInputRef}
        />
      </View>
    </KeyboardAwareScrollView>
  );
};

export default BusinessDetailsStepContent;
