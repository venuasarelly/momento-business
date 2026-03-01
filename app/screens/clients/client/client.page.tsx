import { Pressable, View } from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "@/app/app";
import { ETextColor, Text } from "@/styles/text.component";
import IconButton from "@/styles/buttons/icon-button.component";
import Avatar from "@/styles/avatar.component";
import colors from "@/styles/theme/colors";
import routes from "@/shared/routes";
import { callPhone } from "@/utils/helpers/event-helpers";
import BackIcon from "@/assets/icons/back-icon.svg";
import CalendarAddIcon from "@/assets/icons/calendar-add-icon.svg";
import CallIcon from "@/assets/icons/call-icon.svg";
import NotesIcon from "@/assets/icons/message-icon.svg";
import EditIcon from "@/assets/icons/edit-icon-gray.svg";
import AddGiftIcon from "@/assets/icons/add-gift-icon.svg";
import GiftIcon from "@/assets/icons/gift-icon.svg";
import ClientAppointmentList from "./client-appointment-list.component";
import { IContact } from "@/shared/models";
import constants from "../constants";
import { getShortDate } from "@/utils/helpers/date-helpers";
import PromotionsModal from "../promotions-modal/promotions-modal.components";
import { useEffect, useState } from "react";
import getContacts from "@/utils/api/contacts/get-contacts";

const { PRIMARY, SECONDARY } = ETextColor;
const { textSecondary, primary } = colors;
const { promotionDescriptionDetails } = constants;

const ClientScreen = () => {
  const route = useRoute<RouteProp<RootStackParamList, "Client">>();
  const { contact, fetchContacts } = route.params;

  const [selectedClientPromotions, setSelectedClientPromotions] =
    useState<IContact>();
  const [currentContact, setCurrentContact] = useState(contact);

  const { user, comment, name } = currentContact;
  const { promotions } = user;

  const promotionsLength = promotions.length;
  const firstPromotion = promotions[0];

  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    setCurrentContact(contact);
    selectedClientPromotions && setSelectedClientPromotions(contact);
  }, [contact]);

  useEffect(() => {
    selectedClientPromotions &&
      promotionsLength < 2 &&
      setSelectedClientPromotions(undefined);
  }, [promotionsLength]);

  const onbackPressed = () => {
    navigation.goBack();
  };

  const onCallPress = () => callPhone(user.phone);

  const onAddAppointmentPress = () => {
    navigation.navigate(routes.createAppointment, {
      contact: currentContact,
    });
  };

  const onUpdateContact = async () => {
    try {
      const newContacts = await getContacts();
      onRefetchContact(newContacts);
    } catch (error) {
      // TODO - handle error
      console.log("error", error);
    }
  };

  const onRefetchContact = (contacts: IContact[]) => {
    const newContact: IContact | undefined = contacts.find(
      (currContact) => currContact.id === currentContact?.id,
    );
    if (newContact) {
      setCurrentContact(newContact);
      fetchContacts();
    }
  };

  const onEditPress = () => {
    navigation.navigate(routes.addClient, {
      contact: currentContact,
      onComplete: onRefetchContact,
    });
  };

  const onAddGiftPress = () => {
    navigation.navigate(routes.sendPromotions, {
      userIds: [currentContact.user.id],
      onSubmit: onUpdateContact,
    });
  };

  const onViewPromotionsPress = () => {
    setSelectedClientPromotions(currentContact);
  };

  return (
    <View className={"h-full px-4 bg-background"}>
      <SafeAreaView>
        <View className={"flex-row justify-between w-full"}>
          <Pressable
            className={"p-2 flex items-center justify-center"}
            onPress={onbackPressed}
          >
            <BackIcon color={textSecondary} />
          </Pressable>
          <Pressable
            className={"p-2 flex items-center justify-center"}
            onPress={onEditPress}
          >
            <EditIcon />
          </Pressable>
        </View>
      </SafeAreaView>
      <View className={"items-center gap-4"}>
        <Avatar user={user} className={"!w-24 !h-24 !border-0"} />
        <View className={"items-center gap-2"}>
          <Text text={name || user.name} bold size={"text-lg"} />
          {comment && comment.length > 0 && (
            <View className={"flex-row gap-2 items-center"}>
              <NotesIcon color={textSecondary} width={13} />
              <Text text={comment} size={"text-xs"} color={SECONDARY} />
            </View>
          )}
          {promotionsLength === 1 && (
            <View className={"bg-primaryOpacity rounded-xl px-4 py-1"}>
              <Text
                text={promotionDescriptionDetails(
                  firstPromotion.details,
                  getShortDate(firstPromotion.expires_at),
                )}
                size={"text-xs"}
                color={PRIMARY}
              />
            </View>
          )}
        </View>
        <View className={"flex-row gap-2"}>
          {promotionsLength > 1 && (
            <IconButton
              onPress={onViewPromotionsPress}
              Icon={GiftIcon}
              bgColor={"bg-primaryOpacity"}
              className={"w-10 h-10"}
              countIndicator={promotionsLength}
              color={primary}
            />
          )}
          <IconButton
            onPress={onCallPress}
            Icon={CallIcon}
            className={"w-10 h-10"}
          />
          <IconButton
            onPress={onAddGiftPress}
            Icon={AddGiftIcon}
            className={"w-10 h-10"}
          />
          <IconButton
            onPress={onAddAppointmentPress}
            Icon={CalendarAddIcon}
            color={textSecondary}
            className={"w-10 h-10"}
          />
        </View>
      </View>
      <ClientAppointmentList contact={currentContact} />
      <PromotionsModal
        selectedClientPromotions={selectedClientPromotions}
        refetchData={onUpdateContact}
        setSelectedClientPromotions={setSelectedClientPromotions}
        closeAfterUpdateExperation={false}
      />
    </View>
  );
};

export default ClientScreen;
