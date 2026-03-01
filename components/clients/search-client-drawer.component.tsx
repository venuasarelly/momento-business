import { RootStackParamList } from "@/app/app";
import { IContact } from "@/shared/models";
import routes from "@/shared/routes";
import {
  EClientFilterScope,
  EClientsSortBy,
  EClientsSortDirection,
} from "@/shared/types";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import Drawer from "@/styles/drawer.component";
import SearchInput from "@/styles/search-input.component";
import { Text } from "@/styles/text.component";
import getContacts from "@/utils/api/contacts/get-contacts";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import * as Contacts from "expo-contacts";
import { useEffect, useState } from "react";
import { Alert, FlatList, ScrollView, View } from "react-native";
import ClientCard from "./client-card.component";
import constants from "./clients.constants";

const {
  searchClientTitle,
  searchPlaceholder,
  existingClientsTitle,
  fromMyContactsTitle,
  addClient,
  noClientsText,
} = constants;

interface Props {
  open: boolean;
  onClose: () => void;
  onSelectClient: (client: IContact) => void;
}

const SearchClientDrawer = ({ open, onClose, onSelectClient }: Props) => {
  const [contacts, setContacts] = useState<IContact[]>();
  const [search, setSearch] = useState("");
  const [phoneContacts, setPhoneContacts] = useState<IContact[]>([]);
  const [hasPermission, setHasPermission] = useState(false);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    if (!open) {
      setSearch("");
      setPhoneContacts([]);
      setHasPermission(false);
    }
  }, [open]);

  useEffect(() => {
    fetchContacts();
    search && requestContactsPermission();
  }, [search]);

  const fetchContacts = async () => {
    const contacts = await getContacts({
      scope: EClientFilterScope.ALL,
      sort_by: EClientsSortBy.NAME,
      sort_direction: EClientsSortDirection.ASC,
      q: search,
    });
    setContacts(contacts);
  };

  const requestContactsPermission = async () => {
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === "granted") {
        setHasPermission(true);
        fetchPhoneContacts();
      } else {
        // TODO - not peritted flow
        Alert.alert(
          "Permission Denied",
          "You need to allow access to contacts to search them.",
        );
      }
    } catch (error) {
      console.error("Error requesting contacts permission:", error);
    }
  };

  const fetchPhoneContacts = async () => {
    try {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
      });

      const filteredContacts = data
        .filter((contact) =>
          contact.name?.toLowerCase().includes(search.toLowerCase()),
        )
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

  const showPhoneContacts = search && hasPermission && !!phoneContacts.length;

  const selectClient = (client: IContact) => {
    onSelectClient(client as IContact);
    onClose();
  };

  const onAddClient = (newClients: IContact[], newClient?: IContact) => {
    setContacts(newClients);
    if (newClient) {
      onSelectClient(newClient);
    }
  };

  const onSelectPhoneContact = (client: IContact) => {
    onClose();
    navigation.navigate(routes.addClient, {
      // @ts-ignore
      contact: { ...client, id: undefined } as IContact,
      onComplete: onAddClient,
    });
  };

  const onAddClientPress = () => {
    onClose();
    navigation.navigate(routes.addClient, {
      contact: { user: { name: search } } as IContact,
      onComplete: onAddClient,
    });
  };

  return (
    <Drawer
      isOpen={open}
      onClose={onClose}
      title={searchClientTitle}
      fullHeight
    >
      <ScrollView
        className={"h-[80%]"}
        contentContainerClassName={"flex-grow gap-9 pt-5 pb-10"}
      >
        <View className={"gap-4"}>
          <View className={"flex-row"}>
            <SearchInput
              placeholder={searchPlaceholder}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          <Button
            type={EButtonType.GHOST_PRIMARY}
            label={addClient}
            onPress={onAddClientPress}
            className={"p-0 !justify-start"}
          />
        </View>
        <View className={"gap-8 flex-1"}>
          {!contacts || contacts.length === 0 ? (
            !showPhoneContacts ? (
              <View className={"justify-center items-center py-8 h-full"}>
                <Text
                  text={noClientsText}
                  className={"text-textSecondary"}
                  size={"text-2xl"}
                  semiBold
                />
              </View>
            ) : (
              <></>
            )
          ) : (
            <View>
              <Text text={existingClientsTitle} semiBold />
              <FlatList
                data={contacts}
                renderItem={({ item }) => (
                  <ClientCard
                    contact={item}
                    onContactSelected={selectClient}
                    showActionButtons={false}
                  />
                )}
                scrollEnabled={false}
                contentContainerClassName={"gap-4 p-2"}
              />
            </View>
          )}
          {showPhoneContacts && (
            <View className={"flex-1"}>
              <Text text={fromMyContactsTitle} semiBold />
              <FlatList
                data={phoneContacts}
                renderItem={({ item }) => (
                  <ClientCard
                    contact={item}
                    onContactSelected={onSelectPhoneContact}
                    showActionButtons={false}
                  />
                )}
                scrollEnabled={false}
                contentContainerClassName={"gap-4"}
              />
            </View>
          )}
        </View>
      </ScrollView>
    </Drawer>
  );
};

export default SearchClientDrawer;
