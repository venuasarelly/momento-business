import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import PopupModal from "@/styles/modals/popup-modal.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import patchPromotions from "@/utils/api/promotions/patch-promotions";
import { IContact } from "@/shared/models";
import routes from "@/shared/routes";
import { RootStackParamList } from "@/app/app";
import PromotionText, { RLM } from "./promotion-text.components";
import constants from "../constants";
import { IPromotion } from "@/shared/types";
import SinglePromotion from "./single-promotion";

const {
  promotionsModalTitle,
  markAsUsed,
  updateExpiresAt,
  multiplePromotions,
} = constants;

interface Props {
  selectedClientPromotions?: IContact;
  setSelectedClientPromotions: (
    value: React.SetStateAction<IContact | undefined>,
  ) => void;
  refetchData: () => Promise<void>;
  closeAfterUpdateExperation?: boolean;
}

const PromotionsModal = ({
  selectedClientPromotions,
  setSelectedClientPromotions,
  refetchData,
  closeAfterUpdateExperation = true,
}: Props) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [markAsUsedLoading, setMarkAsUsedLoading] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const { user, name } = selectedClientPromotions ?? {};
  const { promotions } = user ?? {};
  const promotionsLength = promotions?.length;
  const displayName = name || user?.name || "";

  useEffect(() => {
    setMarkAsUsedLoading(false);
  }, [selectedClientPromotions]);

  const onClose = () => setSelectedClientPromotions(undefined);

  const handleMenuToggle = (id: number | null) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const onMarkAsUsed = async (id: number, close = true) => {
    try {
      setMarkAsUsedLoading(true);
      await patchPromotions({ promotion_ids: [id], is_used: true });
      await refetchData();
      close && onClose();
    } catch (error) {
      // TODO - error handling
      console.log("error", error);
    } finally {
      setMarkAsUsedLoading(false);
    }
  };

  const onSubmitUpdateDate = async () => {
    try {
      await refetchData();
    } catch (error) {
      // TODO - error handling
      console.log("error", error);
    } finally {
      closeAfterUpdateExperation && onClose();
    }
  };

  const onUpdateExpiration = (promotion: IPromotion) => {
    if (!selectedClientPromotions) return;
    onClose();
    navigation.navigate(routes.updatePromotionExpiration, {
      onBack: () => {
        closeAfterUpdateExperation &&
          setSelectedClientPromotions(selectedClientPromotions);
      },
      onSubmit: onSubmitUpdateDate,
      contactName: displayName,
      promotion,
    });
  };

  if (!selectedClientPromotions) return <></>;

  return (
    <PopupModal
      title={promotionsModalTitle(displayName)}
      visible
      onClose={onClose}
    >
      {!!promotionsLength &&
        (promotionsLength > 1 ? (
          <View className={"gap-8"}>
            <Text className={"text-center"}>
              {RLM}
              <Text>{displayName}</Text>
              {multiplePromotions}
              {RLM}
            </Text>
            <FlatList
              data={promotions}
              renderItem={({ item }) => (
                <SinglePromotion
                  promotion={item}
                  name={displayName}
                  onMenuToggle={handleMenuToggle}
                  openMenuId={openMenuId}
                  onUpdateExpiration={onUpdateExpiration}
                  onMarkAsUsed={onMarkAsUsed}
                />
              )}
              className={"max-h-60"}
              contentContainerClassName={"gap-2 p-2"}
            />
          </View>
        ) : (
          <View className={"gap-8"}>
            <PromotionText promotion={promotions[0]} name={displayName} />
            <View className={"gap-3"}>
              <Button
                label={markAsUsed}
                onPress={() => onMarkAsUsed(promotions[0].id)}
                type={EButtonType.PRIMARY}
                loading={markAsUsedLoading}
              />
              <Button
                label={updateExpiresAt}
                onPress={() => onUpdateExpiration(promotions[0])}
              />
            </View>
          </View>
        ))}
    </PopupModal>
  );
};

export default PromotionsModal;
