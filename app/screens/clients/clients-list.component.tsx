import ClientCard from "@/components/clients/client-card.component";
import { IContact } from "@/shared/models";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import { Text } from "@/styles/text.component";
import PromotionsModal from "./promotions-modal/promotions-modal.components";
import { useContactsStore } from "@/store/contacts.store";
import constants from "./constants";
import { getShortDate } from "@/utils/helpers/date-helpers";

const { promotionDescriptionDetails, noClientsText } = constants;

interface Props {
  contacts: IContact[];
  onContactSelected: (contact: IContact) => void;
  fetchContacts: () => Promise<void>;
  selectedUsersIds: number[];
  onSelectUserId: (id: number) => void;
  isMultiSelection: boolean;
}

const ClientsList = ({
  contacts,
  onContactSelected,
  fetchContacts,
  isMultiSelection,
  onSelectUserId,
  selectedUsersIds,
}: Props) => {
  const with_active_promotion = useContactsStore(
    (state) => state.filters.with_active_promotion,
  );
  const [selectedClientPromotions, setSelectedClientPromotions] =
    useState<IContact>();

  useEffect(() => {
    if (selectedClientPromotions && contacts.length) {
      const newClient = contacts.find(
        (contact) => contact.id === selectedClientPromotions.id,
      );

      newClient?.user.promotions?.length &&
        setSelectedClientPromotions(newClient);
    }
  }, [contacts, selectedClientPromotions]);

  const getInfoText = (contact: IContact) => {
    if (!with_active_promotion) return;

    const { user } = contact;
    const { promotions } = user;
    if (!promotions?.length || promotions.length > 1) return;

    const promotion = promotions[0];
    return promotionDescriptionDetails(
      promotion.details,
      getShortDate(promotion.expires_at),
    );
  };

  const getIsDisabled = (contact: IContact) => {
    if (!isMultiSelection || !with_active_promotion) return false;

    const { user } = contact;
    const { promotions } = user;

    return !!(promotions?.length > 1);
  };

  return (
    <View className={"flex-1"}>
      {contacts.length === 0 ? (
        <View className="flex-1 justify-center items-center">
          <Text
            text={noClientsText}
            className={"text-textSecondary"}
            size={"text-2xl"}
            semiBold
          />
        </View>
      ) : (
        <FlatList
          data={contacts}
          contentContainerClassName={"gap-3 px-4"}
          contentContainerStyle={{
            paddingBottom: 130,
          }}
          renderItem={({ item }) => (
            <ClientCard
              contact={item}
              onContactSelected={(contact) =>
                onContactSelected(contact as IContact)
              }
              onPromotionPress={setSelectedClientPromotions}
              isMultiSelection={isMultiSelection}
              onSelectUserId={onSelectUserId}
              selectedUsersIds={selectedUsersIds}
              infoText={getInfoText(item)}
              disabled={getIsDisabled(item)}
            />
          )}
        />
      )}
      <PromotionsModal
        selectedClientPromotions={selectedClientPromotions}
        refetchData={fetchContacts}
        setSelectedClientPromotions={setSelectedClientPromotions}
      />
    </View>
  );
};

export default ClientsList;
