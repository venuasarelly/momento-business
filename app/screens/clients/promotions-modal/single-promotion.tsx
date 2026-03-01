import { Text, View } from "react-native";
import constants from "../constants";
import { EMenuActionType, IPromotion } from "@/shared/types";
import shadows from "@/styles/theme/shadows";
import PromotionText from "./promotion-text.components";
import IconButton from "@/styles/buttons/icon-button.component";
import MenuIcon from "@/assets/icons/menu-icon.svg";
import colors from "@/styles/theme/colors";
import { useRef } from "react";
import MenuTooltip from "@/styles/menu-tooltip.component";

const { menuOptions } = constants;

interface Props {
  promotion: IPromotion;
  name: string;
  onMenuToggle: (id: number | null) => void;
  openMenuId: number | null;
  onUpdateExpiration: (promotion: IPromotion) => void;
  onMarkAsUsed: (id: number, close?: boolean) => Promise<void>;
}

const SinglePromotion = ({
  promotion,
  name,
  onMenuToggle,
  openMenuId,
  onUpdateExpiration,
  onMarkAsUsed,
}: Props) => {
  const { id } = promotion;
  const isMenuOpen = openMenuId === id;

  const menuAnchorRef = useRef<View>(null);

  const onOpenMenu = () => {
    id && onMenuToggle(id);
  };

  const onCloseMenu = () => {
    onMenuToggle(null);
  };

  const handleMenuSelect = async (action: EMenuActionType) => {
    switch (action) {
      case EMenuActionType.MARK_AS_USED:
        await onMarkAsUsed(id, false);
        break;
      case EMenuActionType.UPDATE_EXPIRATION:
        onUpdateExpiration(promotion);
        break;
    }
    onCloseMenu();
  };

  return (
    <View
      className={"bg-white rounded-lg py-3 px-1.5 flex-row w-full"}
      style={shadows.shadowSm}
    >
      <View className={"flex-row gap-2 h-full"}>
        <View className={"h-full w-1 rounded-full bg-primary"} />
        <View className={"flex-row w-full pe-6 justify-between"}>
          <PromotionText promotion={promotion} name={name} textCenter={false} />
          <View className={"self-start"}>
            <IconButton
              Icon={MenuIcon}
              onPress={onOpenMenu}
              bgColor={"bg-grayBackground"}
              color={colors.primary}
              ref={menuAnchorRef}
            />
            <MenuTooltip
              visible={isMenuOpen}
              options={menuOptions}
              onSelect={handleMenuSelect}
              onClose={onCloseMenu}
              anchorRef={menuAnchorRef}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default SinglePromotion;
