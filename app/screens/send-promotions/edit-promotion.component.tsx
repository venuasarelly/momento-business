import { Pressable, Text as ReactText, TextInput, View, FlatList } from "react-native";
import constants from "./constants";
import PromotionsStepWrapper from "./promotions-step-wrapper.component";
import { PromotionsStepProps } from "./select-promotion.component";
import { ETextColor, Text } from "@/styles/text.component";
import { useUserStore } from "@/store/user.store";
import clsx from "clsx";
import colors from "@/styles/theme/colors";
import { getShortDate } from "@/utils/helpers/date-helpers";
import CalendarIcon from "@/assets/icons/calendar-icon.svg";
import { useState } from "react";
import ChooseDateDrawer from "@/styles/choose-date-drawer.component";
import shadows from "@/styles/theme/shadows";

const { PRIMARY, SECONDARY } = ETextColor;
const { textSecondary, primary } = colors;

const {
  editPromotionSubtitle,
  givesYou,
  descriptionPlaceholder,
  waitingToSeeYou,
  validUntil,
  datePlaceholder,
  expirationTitle,
  examplePromotions,
  quickInputOptions,
} = constants;

const EditPromotion = ({
  selectedPromotion,
  onSend,
  onBack,
  description,
  setDescription,
  selectedDate,
  setDate,
}: PromotionsStepProps) => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const { user } = useUserStore();

  if (!selectedPromotion || !user) return <></>;

  const openDatePicker = () => setIsDatePickerOpen(true);
  const closeDatePicker = () => setIsDatePickerOpen(false);

  const { name, description: promotionTypeDescription } = selectedPromotion;
  const dateValue = selectedDate ? getShortDate(selectedDate, "/") : undefined;

  return (
    <PromotionsStepWrapper
      title={name}
      subtitle={editPromotionSubtitle}
      step={2}
      isNextDisabled={!description || !selectedDate}
      onNext={onSend}
      onBack={onBack}
    >
      <View className={"gap-2"}>
        <Text text={name} bold />
        <View
          className={"gap-4 px-2 py-4 border-gray border-[1px] rounded-[14px]"}
        >
          <View className={"gap-1 items-start"}>
            <Text text={promotionTypeDescription} size={"text-lg"} />
            <ReactText className={"text-lg"}>
              <ReactText className="font-assistantBold">{user.name}</ReactText>
              {givesYou}:
            </ReactText>
          </View>
          <TextInput
            style={{ textAlign: "right" }}
            placeholder={descriptionPlaceholder}
            value={description}
            onChangeText={setDescription}
            placeholderTextColor={textSecondary}
            multiline
            returnKeyType={"default"}
            className={clsx(
              "font-assistant focus:bg-grayBackground rtl p-2 rounded-md color-primary text-base focus-visible:outline-none border border-gray focus:border-primary min-h-36 max-h-36",
              !!description ? "bg-grayBackground" : "bg-transparent",
            )}
            textAlignVertical={"top"}
          />
          <View className={"gap-3"}>
            <Text text={examplePromotions} semiBold size={"text-base"} />
            <FlatList
              data={quickInputOptions}
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ direction: "ltr" }}
              inverted
              contentContainerClassName={"gap-3 px-4 mt-[5px]"}
              renderItem={({ item }) => (
                <Pressable onPress={() => setDescription(item)}>
                  <View
                    className={"items-center p-2 min-h-10 rounded-md px-4 bg-white"}
                    style={shadows.shadowSm}
                  >
                    <Text
                      className={"text-sm"}
                      text={item}
                      color={ETextColor.DEFAULT}
                    />
                  </View>
                </Pressable>
              )}
            />
          </View>
          <Text text={waitingToSeeYou} />
          <Text text={validUntil} />
          <Pressable
            className={clsx(
              "border h-10 rounded-md p-2 flex flex-row justify-between items-center border-gray w-40 ",
              !!dateValue ? "bg-grayBackground" : "bg-transparent",
            )}
            onPress={openDatePicker}
          >
            <Text
              text={!!dateValue ? dateValue : datePlaceholder}
              color={!!dateValue ? PRIMARY : SECONDARY}
            />
            <CalendarIcon color={!!dateValue ? textSecondary : primary} />
          </Pressable>
        </View>
        <ChooseDateDrawer
          isOpen={isDatePickerOpen}
          onClose={closeDatePicker}
          date={selectedDate || new Date()}
          onDateSelect={setDate}
          title={expirationTitle}
        />
      </View>
    </PromotionsStepWrapper>
  );
};

export default EditPromotion;
