import { useEffect, useState } from "react";
import { useNavigation, useRoute } from "@react-navigation/native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "@/app/app";
import ScreenWithBackWrapper from "@/components/screen-with-back-wrapper/screen-with-back-wrapper.component";
import constants from "./constants";
import { Text, View } from "react-native";
import { Title } from "@/styles/text.component";
import { RLM } from "../clients/promotions-modal/promotion-text.components";
import DrawerField from "@/styles/input-fields/drawer-field.component";
import colors from "@/styles/theme/colors";
import CalendarIcon from "@/assets/icons/calendar-icon.svg";
import { getShortDate, getShortTimestamp } from "@/utils/helpers/date-helpers";
import ChooseDateDrawer from "@/styles/choose-date-drawer.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import patchPromotions from "@/utils/api/promotions/patch-promotions";

const { title, subtitle, fieldTitle, sendButtonTitle } = constants;

const UpdatePromotionExpiration = () => {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [tempDate, setTempDate] = useState<Date | null>(null);
  const navigation = useNavigation();
  const route =
    useRoute<RouteProp<RootStackParamList, "UpdatePromotionExpiration">>();
  const params = route.params;
  const contactName = params?.contactName;
  const promotion = params?.promotion;
  const onBack = params?.onBack;
  const onSubmit = params?.onSubmit;

  const handleBack = () => {
    navigation.goBack();
  };

  useEffect(() => {
    return () => onBack?.();
  }, []);

  useEffect(() => {
    promotion && setTempDate(promotion.expires_at);
  }, [promotion]);

  const openDatePicker = () => {
    setIsDatePickerOpen(true);
  };

  const closeDatePicker = () => setIsDatePickerOpen(false);

  const onSelectDate = (selectedDate: Date) => {
    setTempDate(selectedDate);
  };

  const onSubmitPress = async () => {
    if (!tempDate || !promotion) return;
    try {
      setSubmitLoading(true);
      await patchPromotions({
        promotion_ids: [promotion.id],
        expires_at: getShortTimestamp(tempDate),
      });
      await onSubmit?.();
      navigation.goBack();
    } catch (error) {
      // TODO - error handling
      console.log("error", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  if (!promotion) return <></>;

  const isSubmitDisabled =
    !!tempDate &&
    new Date(promotion.expires_at).getDate() === new Date(tempDate).getDate();

  return (
    <ScreenWithBackWrapper title={title} onBack={handleBack}>
      <View className={"pt-16 px-4 gap-14 h-full justify-between"}>
        <View className={"items-center gap-3"}>
          <Title text={title} className={"font-assistantSemiBold"} />
          <Text className={"text-center"}>
            {RLM}
            {subtitle}
            <Text className={"text-primary"}>{contactName}</Text>
            {RLM}
          </Text>
        </View>
        <DrawerField
          label={fieldTitle}
          value={getShortDate(tempDate || promotion.expires_at, "/")}
          onChange={openDatePicker}
          placeholder={"dd/mm/yy"}
          isFocused={false}
          icon={<CalendarIcon color={colors.textSecondary} />}
        />
        <Button
          label={sendButtonTitle}
          type={EButtonType.PRIMARY}
          onPress={onSubmitPress}
          className={"mt-64"}
          disabled={isSubmitDisabled}
          loading={submitLoading}
        />
        <ChooseDateDrawer
          isOpen={isDatePickerOpen}
          onClose={closeDatePicker}
          date={tempDate || promotion.expires_at}
          onDateSelect={onSelectDate}
          title={fieldTitle}
        />
      </View>
    </ScreenWithBackWrapper>
  );
};

export default UpdatePromotionExpiration;
