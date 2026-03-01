import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  View,
} from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import IconButton from "@/styles/buttons/icon-button.component";
import colors from "@/styles/theme/colors";
import DropdownHeader from "@/styles/dropdown-header.component";
import OptionsListDrawer from "@/styles/options-list-drawer.component";
import InputField from "@/styles/input-fields/input-field.component";
import DrawerFieldWithArrow from "@/styles/input-fields/drawer-field-with-arrow.component";
import { ICategory, IServiceFull, IServiceRequest } from "@/shared/types";
import TrashIcon from "@/assets/icons/delete-icon.svg";
import MessageIcon from "@/assets/icons/message-icon.svg";
import MessageDrawer from "./message-drawer.component";
import constants from "../../login.constants";
import DurationDrawer from "./duration-drawer.component";
import { getDurationDisplay } from "./services-helpers";
import CheckBox from "@/styles/checkbox.component";

const { textPrimary, primary } = colors;
const {
  serviceType,
  serviceNameField,
  serviceDurationField,
  servicePriceField,
  serviceMessageField,
  introCallField,
} = constants;

interface Props {
  serviceTypes: ICategory[];
  service?: IServiceFull;
  setService: (field: string, value: string | boolean | number) => void;
  onDelete: () => void;
  setFocusedInputRef?: React.Dispatch<
    React.SetStateAction<React.RefObject<TextInput> | undefined>
  >;
}

const Service = ({
  serviceTypes,
  service,
  setService,
  onDelete,
  setFocusedInputRef,
}: Props) => {
  const [servicesDrawerOpen, setServicesDrawerOpen] = useState(false);
  const [messageDrawerOpen, setMessageDrawerOpen] = useState(false);
  const [durationDrawerOpen, setDurationDrawerOpen] = useState(false);

  const openServicesDrawer = () => setServicesDrawerOpen(true);
  const closeServicesDrawer = () => setServicesDrawerOpen(false);
  const openMessageDrawer = () => setMessageDrawerOpen(true);
  const closeMessageDrawer = () => setMessageDrawerOpen(false);
  const openDurationDrawer = () => setDurationDrawerOpen(true);
  const closeDurationDrawer = () => setDurationDrawerOpen(false);

  const onSelectServiceType = (option: any) => {
    setService("category_id", option.id);
    closeServicesDrawer();
  };

  const updateField = (field: string) => (value: string | number | boolean) => {
    setService(field, value);
  };

  const { category, message, price, time, name, requires_intro_call } =
    service ?? {};
  const tempCategory = (service as IServiceRequest)?.category_id;
  const selectedtype = serviceTypes?.find((item) =>
    tempCategory ? item.id === tempCategory : item.name === category?.name,
  );
  const serviceTypeText =
    (tempCategory ? selectedtype?.name : category?.name) ?? "";
  const durationText = getDurationDisplay(time ?? 0);

  const renderContent = () => (
    <View className={"flex gap-3"}>
      <View className={"flex flex-row justify-between"}>
        <View>
          <Text text={serviceType} color={ETextColor.SECONDARY} />
          <DropdownHeader text={serviceTypeText} onPress={openServicesDrawer} />
        </View>
        <View className={"flex flex-row gap-2 h-10"}>
          <IconButton
            Icon={MessageIcon}
            color={!!message ? primary : textPrimary}
            onPress={openMessageDrawer}
            disabled={!service?.category}
          />
          <IconButton Icon={TrashIcon} color={textPrimary} onPress={onDelete} />
        </View>
      </View>
      <InputField
        label={serviceNameField.label}
        placeholder={serviceNameField.placeholder}
        value={name ?? ""}
        onChange={updateField(serviceNameField.key)}
        setFocusedInputRef={setFocusedInputRef}
      />
      <View className={"flex flex-row gap-4"}>
        <View className={"w-[48%]"}>
          <DrawerFieldWithArrow
            label={serviceDurationField.label}
            placeholder={serviceDurationField.placeholder}
            value={durationText}
            onChange={openDurationDrawer}
          />
        </View>
        <View className={"w-[48%]"}>
          <InputField
            label={servicePriceField.label}
            placeholder={servicePriceField.placeholder}
            value={price?.toString() ?? ""}
            onChange={updateField(servicePriceField.key)}
            setFocusedInputRef={setFocusedInputRef}
            keyboardType={"numeric"}
          />
        </View>
      </View>
      <CheckBox
        onPress={updateField(introCallField.key)}
        selected={!!requires_intro_call}
        text={introCallField.label}
        size={"text-base"}
      />
      <OptionsListDrawer
        open={servicesDrawerOpen}
        onClose={closeServicesDrawer}
        options={serviceTypes}
        title={serviceType}
        setSelectedOption={onSelectServiceType}
        selectedOption={selectedtype}
      />
      <MessageDrawer
        isOpen={messageDrawerOpen}
        onClose={closeMessageDrawer}
        message={message}
        onAddMessage={updateField(serviceMessageField.key)}
        serviceName={serviceTypeText}
      />
      <DurationDrawer
        open={durationDrawerOpen}
        onClose={closeDurationDrawer}
        setTime={updateField("time")}
        time={time}
      />
    </View>
  );

  const isAndroid = Platform.OS === "android";

  return isAndroid ? (
    <KeyboardAvoidingView behavior={"height"} style={{ flex: 1 }}>
      <ScrollView keyboardShouldPersistTaps={"always"}>
        {renderContent()}
      </ScrollView>
    </KeyboardAvoidingView>
  ) : (
    renderContent()
  );
};

export default Service;
