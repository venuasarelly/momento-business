import { useEffect, useState, useRef, useCallback } from "react";
import { Platform, View, Alert, FlatList, TextInput } from "react-native";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import moment from "moment";
import * as Contacts from "expo-contacts";
import { RootStackParamList } from "@/app/app";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";
import { IContactRequest } from "@/shared/requests";
import { IContact } from "@/shared/models";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import DrawerField from "@/styles/input-fields/drawer-field.component";
import InputField from "@/styles/input-fields/input-field.component";
import PhoneInput from "@/styles/input-fields/phone-input.component";
import PickerModal from "@/styles/input-fields/picker-modal.component";
import { Text } from "@/styles/text.component";
import colors from "@/styles/theme/colors";
import updateContact from "@/utils/api/contacts/update-contact";
import sharedConstants from "@/shared/constants";
import CalendarIcon from "@/assets/icons/calendar-icon.svg";
import { useContactsStore } from "@/store/contacts.store";
import Drawer from "@/styles/drawer.component";
import SearchInput from "@/styles/search-input.component";
import ClientCard from "@/components/clients/client-card.component";

const { add } = sharedConstants;

const AddClient = () => {
  const { fetchContacts } = useContactsStore();
  const route = useRoute<RouteProp<RootStackParamList, "AddClient">>();
  const params = route.params;
  const contact = params?.contact;
  const onComplete = params?.onComplete;
  const [tempDate, setTempDate] = useState<number | null>(null);
  const [contactRequest, setContactRequest] = useState<IContactRequest>();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [contactPickerOpen, setContactPickerOpen] = useState(false);
  const [phoneContacts, setPhoneContacts] = useState<IContact[]>([]);
  const [contactSearch, setContactSearch] = useState("");
  const [hasPermission, setHasPermission] = useState(false);
  const [selectedPhoneNumber, setSelectedPhoneNumber] = useState<string | undefined>();
  const searchInputRef = useRef<TextInput>(null);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const onFieldChange = (field: string) => (text: string) => {
    setContactRequest((prev) => ({ ...prev, [field]: text }));
  };

  useEffect(() => {
    if (!contact) return;

    const user = contact?.user;
    const phone = user?.phone;
    setContactRequest((prev) => ({
      ...prev,
      user_id: user?.id,
      id: contact?.id,
      birth_day: contact?.birth_day ?? user?.birth_date ?? undefined,
      phone,
      name: contact?.name || user?.name,
      comment: contact?.comment ?? undefined,
    }));
    setSelectedPhoneNumber(phone);
  }, [contact]);

  const onBackPressed = () => {
    navigation.goBack();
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

  const onCloseModal = () => {
    setIsDatePickerOpen(false);
    setFocusedField(null);
  };

  const openDatePicker = () => {
    setTempDate(new Date(contactRequest?.birth_day as any)?.getTime());
    setIsDatePickerOpen(true);
  };

  const onSaveDateIOS = useCallback(() => {
    if (tempDate) {
      onFieldChange("birth_day")(new Date(tempDate).toISOString());
      onCloseModal();
    }
  }, [tempDate]);

  const onSaveDateAndroid = useCallback((timestamp: number) => {
    onFieldChange("birth_day")(new Date(timestamp).toISOString());
    onCloseModal();
  }, []);

  const updateClient = async () => {
    try {
      setIsLoading(true);
      const contacts = await updateContact([contactRequest!]);
      await fetchContacts();
      if (contacts != null) {
        const newClient = contacts.find(
          (c) =>
            c.user.phone === contactRequest?.phone &&
            c.name === contactRequest?.name,
        );
        setContactRequest(undefined);
        onComplete?.(contacts, newClient);
        onBackPressed();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const isSubmitDisabled =
    contactRequest?.name == null ||
    contactRequest?.name.length < 2 ||
    contactRequest.phone == null;

  const isPhoneFocused = focusedField === "phone";
  const datePickerValue = tempDate ? new Date(tempDate) : new Date();

  useEffect(() => {
    !isDatePickerOpen &&
      Platform.OS === "ios" &&
      setTempDate((contactRequest?.birth_day as any) ?? new Date());
  }, [isDatePickerOpen]);

  useEffect(() => {
    if (contactPickerOpen) {
      requestContactsPermission();
      // Auto-focus the search input when drawer opens
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300);
    } else {
      setContactSearch("");
      setPhoneContacts([]);
    }
  }, [contactPickerOpen]);

  const onPhoneChange = (phone: string) => {
    // When phone is manually changed, clear selectedPhoneNumber so initValue doesn't override
    if (selectedPhoneNumber && phone !== selectedPhoneNumber) {
      setSelectedPhoneNumber(undefined);
    }
    onFieldChange("phone")(phone);
  };

  useEffect(() => {
    if (hasPermission) {
      fetchPhoneContacts();
    }
  }, [contactSearch, hasPermission]);

  const requestContactsPermission = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === "granted") {
        setHasPermission(true);
        fetchPhoneContacts();
      } else {
        Alert.alert(
          "הרשאה נדחתה",
          "יש לאפשר גישה לאנשי קשר כדי לבחור מהם.",
        );
      }
    } catch (error) {
      console.error("Error requesting contacts permission:", error);
    }
  };

  const fetchPhoneContacts = async () => {
    try {
      // Only fetch if search term is at least 2 characters
      if (!contactSearch || contactSearch.length < 2) {
        setPhoneContacts([]);
        return;
      }

      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
      });

      const filteredContacts = data
        .filter((contact) => {
          const nameMatch = contact.name?.toLowerCase().includes(contactSearch.toLowerCase());
          const phoneMatch = contact.phoneNumbers?.some(phone => 
            phone.number?.includes(contactSearch)
          );
          return nameMatch || phoneMatch;
        })
        .filter((contact) => contact.phoneNumbers && contact.phoneNumbers.length > 0)
        .map((contact) => ({
          id: contact.id,
          user: {
            name: contact.name,
            phone: contact.phoneNumbers?.[0]?.number || "",
          },
        }));
      // @ts-ignore
      setPhoneContacts(filteredContacts as IContact[]);
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
    }
  };

  const onSelectPhoneContact = (contact: IContact) => {
    const phone = contact.user?.phone || "";
    const name = contact.user?.name || contact.name || "";
    
    // Clean the phone number (remove spaces, dashes, etc.) for proper parsing
    let cleanedPhone = phone.replace(/\D/g, "");
    
    // Convert international format (+972) to local format (0)
    // If phone starts with 972 (Israel country code), replace with 0
    if (cleanedPhone.startsWith("972") && cleanedPhone.length > 9) {
      cleanedPhone = "0" + cleanedPhone.substring(3);
    }
    // If phone starts with +972 or 00972, handle it
    else if (cleanedPhone.startsWith("00972") && cleanedPhone.length > 10) {
      cleanedPhone = "0" + cleanedPhone.substring(5);
    }
    
    setContactRequest((prev) => ({
      ...prev,
      phone: cleanedPhone,
      name,
    }));
    // Store the phone number for initValue so PhoneInput can parse the prefix
    setSelectedPhoneNumber(cleanedPhone);
    setContactPickerOpen(false);
  };

  return (
    <ScreenWithBackWrapper
      title={contactRequest?.id ? "עריכת פרטי לקוח" : "הוספת לקוח.ה חדש.ה"}
      onBack={onBackPressed}
    >
      <View className={"px-4 justify-between h-5/6 gap-10"}>
        <View className={"gap-9"}>
          <View className={"gap-2"}>
            <InputField
              label={"שם לקוח.ה"}
              value={contactRequest?.name ?? ""}
              onChange={onFieldChange("name")}
              placeholder={"שם לקוח.ה"}
            />
            <Button
              type={EButtonType.GHOST_PRIMARY}
              label={"בחירה מאנשי הקשר"}
              onPress={() => setContactPickerOpen(true)}
              className={"p-0 !justify-start"}
            />
          </View>
          <DrawerField
            label={"יום הולדת"}
            value={
              contactRequest?.birth_day
                ? moment(contactRequest?.birth_day).format("DD-MM-YYYY")
                : ""
            }
            onChange={openDatePicker}
            placeholder={"dd/mm/yy"}
            isFocused={false}
            icon={<CalendarIcon color={colors.textSecondary} />}
            key={"c" + focusedField + contactRequest?.birth_day}
          />
          <View className={"gap-2"}>
            <Text text={"מספר טלפון נייד"} semiBold />
            <PhoneInput
              phone={contactRequest?.phone}
              initValue={selectedPhoneNumber || contact?.user?.phone}
              isFocused={isPhoneFocused}
              onChangePhone={onPhoneChange}
              key={"phone" + selectedPhoneNumber}
              inForm
            />
          </View>
          <InputField
            label={"הוספת הערה על הלקוח.ה"}
            value={contactRequest?.comment ?? ""}
            onChange={onFieldChange("comment")}
            placeholder={
              "מומלץ לכתוב דברים חשובים על הלקוח, כמו רגישויות או הערות עצמיות, הלקוחות לא יראו את מה שנכתב כאן"
            }
            isFocused={false}
            multiline
          />
        </View>
        <View>
          <Button
            label={add}
            onPress={updateClient}
            type={EButtonType.PRIMARY}
            disabled={isSubmitDisabled}
            loading={isLoading}
          />
          {isDatePickerOpen && (
            <PickerModal
              isOpen={isDatePickerOpen}
              onClose={onCloseModal}
              onSave={onSaveDateIOS}
              isDate
              title={"יום הולדת"}
            >
              <DateTimePicker
                value={datePickerValue}
                display={"spinner"}
                locale={"he-IL"}
                mode={"date"}
                textColor={colors.textPrimary}
                onChange={onDateChange}
              />
            </PickerModal>
          )}
        </View>
      </View>
      <Drawer
        isOpen={contactPickerOpen}
        onClose={() => setContactPickerOpen(false)}
        title={"בחירה מאנשי הקשר"}
        fullHeight
        focusedInputRef={searchInputRef}
      >
        <View className={"gap-4 flex-1"}>
          <View className={"px-2"}>
            <View className={"h-14"}>
              <SearchInput
                ref={searchInputRef}
                placeholder={"חיפוש לפי שם או מספר טלפון"}
                value={contactSearch}
                onChangeText={setContactSearch}
                containerCN={"h-full"}
              />
            </View>
          </View>
          {phoneContacts.length > 0 ? (
            <FlatList
              data={phoneContacts}
              renderItem={({ item }) => (
                <ClientCard
                  contact={item}
                  onContactSelected={onSelectPhoneContact}
                  showActionButtons={false}
                />
              )}
              scrollEnabled={true}
              contentContainerClassName={"gap-4 p-2"}
            />
          ) : (
            <View className={"justify-center items-center py-8 flex-1"}>
              <Text
                text={
                  !hasPermission
                    ? "ממתין להרשאה..."
                    : !contactSearch || contactSearch.length < 2
                      ? "הזינו לפחות 2 תווים לחיפוש"
                      : "לא נמצאו תוצאות"
                }
                className={"text-textSecondary"}
                size={"text-lg"}
              />
            </View>
          )}
        </View>
      </Drawer>
    </ScreenWithBackWrapper>
  );
};

export default AddClient;
