import { FlatList, ScrollView, View } from "react-native";
import constants from "./constants";
import { Text, Title } from "@/styles/text.component";
import ShowMoreCardCard from "@/styles/show-more-card.component";
import { useMetaStore } from "@/store/meta.store";
import { useState } from "react";
import { IPromotionType } from "@/shared/types";
import PromotionsStepWrapper from "./promotions-step-wrapper.component";

const { selectPromotionTitle, selectPromotionSubtitle } = constants;

export interface PromotionsStepProps {
  selectedPromotion?: IPromotionType;
  setSelectedPromotion: (promotion?: IPromotionType) => void;
  onNext: () => void;
  onSend: () => void;
  onBack: () => void;
  description?: string;
  setDescription: (description?: string) => void;
  selectedDate?: Date;
  setDate: (date?: Date) => void;
}

const SelectPromotion = ({
  selectedPromotion,
  setSelectedPromotion,
  onNext,
}: PromotionsStepProps) => {
  const { promotion_types } = useMetaStore();

  const onSelect = (promotion: IPromotionType) => () => {
    setSelectedPromotion(
      selectedPromotion?.id === promotion.id ? undefined : promotion,
    );
  };

  return (
    <PromotionsStepWrapper
      title={selectPromotionTitle}
      subtitle={selectPromotionSubtitle}
      step={1}
      isNextDisabled={!selectedPromotion}
      onNext={onNext}
    >
      <FlatList
        scrollEnabled={false}
        data={promotion_types}
        contentContainerClassName={"py-2 gap-4 pb-10"}
        renderItem={({ item }) => (
          <ShowMoreCardCard
            name={item.name}
            image={{ key: item.thumbnail, url: item.thumbnail }}
            onPress={onSelect(item)}
            isSelected={selectedPromotion?.id === item.id}
            showMoreContent={<Text text={item.description} />}
          />
        )}
      />
    </PromotionsStepWrapper>
  );
};

export default SelectPromotion;
