import { TouchableOpacity, View } from "react-native";
import { ETextColor, Text } from "@/styles/text.component";
import Avatar from "@/styles/avatar.component";
import shadows from "@/styles/theme/shadows";
import colors from "@/styles/theme/colors";
import { IContact } from "@/shared/models";
import IconButton from "@/styles/buttons/icon-button.component";
import { formatDateToCustomFormat } from "@/utils/helpers/date-helpers";
import NotesIcon from "@/assets/icons/notes-icon.svg";
import PhoneIcon from "@/assets/icons/phone-icon.svg";
import GiftIcon from "@/assets/icons/gift-icon.svg";
import constants from "./clients.constants";
import { callPhone } from "@/utils/helpers/event-helpers";
import CheckBox from "@/styles/checkbox.component";
import { useMemo } from "react";
import clsx from "clsx";

const { lastVisitTitle } = constants;
const { textSecondary, gray, primary } = colors;
const { PRIMARY, WHITE } = ETextColor;

interface Props {
  contact: IContact;
  onContactSelected: (contact: IContact) => void;
  showActionButtons?: boolean;
  onPromotionPress?: (contact: IContact) => void;
  selectedUsersIds?: number[];
  onSelectUserId?: (id: number) => void;
  isMultiSelection?: boolean;
  infoText?: string;
  disabled?: boolean;
}

const ClientCard = ({
  contact,
  onContactSelected,
  showActionButtons = true,
  onPromotionPress,
  isMultiSelection,
  onSelectUserId,
  selectedUsersIds,
  infoText,
  disabled,
}: Props) => {
  const { last_appointment, comment, user, name } = contact;
  const { name: userName, phone, promotions, id } = user;

  const onCallPress = () => callPhone(phone);
  const onPromotion = () => onPromotionPress?.(contact);

  const isCheckboxSelected = useMemo(
    () =>
      !!isMultiSelection &&
      !!selectedUsersIds?.find((currentId) => currentId === id),
    [isMultiSelection, selectedUsersIds, id],
  );

  return (
    <TouchableOpacity
      className={clsx(
        "rounded-lg p-4 gap-3",
        disabled ? "bg-disabled" : "bg-white",
      )}
      style={shadows.shadowMd}
      onPress={() => onContactSelected(contact)}
      disabled={disabled}
    >
      <View className={"flex-row w-full justify-between"}>
        <View className={"flex-row gap-3 items-center"}>
          {isMultiSelection && !disabled && (
            <CheckBox
              onPress={() => onSelectUserId?.(id)}
              selected={isCheckboxSelected}
            />
          )}
          <View className={"justify-between gap-2"}>
            <View className={"flex-row items-center self-start gap-2"}>
              <Avatar
                user={user}
                className={clsx(
                  "!w-10 !h-10 !border-0",
                  disabled && "opacity-50",
                )}
              />
              <View className={"flex gap-2"}>
                <Text
                  text={name || userName}
                  className={"text-right self-start"}
                  bold
                  disabled={disabled}
                />
                {(infoText || last_appointment) && (
                  <View
                    className={clsx(
                      "bg-background py-1 px-2 rounded-full",
                      disabled ? "bg-gray" : "bg-background",
                    )}
                  >
                    <Text
                      text={
                        infoText ??
                        lastVisitTitle(
                          formatDateToCustomFormat(
                            last_appointment!.start_time,
                          ),
                        )
                      }
                      className={"text-right"}
                      size={"text-xs"}
                      color={disabled ? WHITE : infoText ? PRIMARY : undefined}
                      semiBold
                    />
                  </View>
                )}
              </View>
            </View>
            {comment && (
              <View className={"flex-row gap-2 items-center"}>
                <NotesIcon color={disabled ? gray : textSecondary} />
                <Text
                  text={comment}
                  size={"text-xs"}
                  semiBold
                  disabled={disabled}
                />
              </View>
            )}
          </View>
        </View>
        {showActionButtons && (
          <View className={"justify-between gap-3"}>
            {phone && (
              <IconButton
                onPress={onCallPress}
                Icon={PhoneIcon}
                color={disabled ? gray : textSecondary}
                bgColor={disabled ? "bg-background" : undefined}
                className={"w-10 h-10"}
                disabled={disabled}
              />
            )}
            {promotions?.length > 0 && (
              <IconButton
                onPress={onPromotion}
                Icon={GiftIcon}
                bgColor={disabled ? "bg-background" : "bg-primaryOpacity"}
                className={"w-10 h-10"}
                color={disabled ? gray : primary}
                countIndicator={
                  promotions.length > 1 ? promotions.length : undefined
                }
                disabled={disabled}
              />
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default ClientCard;
