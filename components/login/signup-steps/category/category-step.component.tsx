import { useState } from "react";
import { FlatList, View } from "react-native";
import TitleAndText from "@/styles/title-and-text.coomponent";
import StepWrapper from "@/styles/step-wrapper/step-wrapper.component";
import { ICategory } from "@/shared/types";
import { useUserStore } from "@/store/user.store";
import { useMetaStore } from "@/store/meta.store";
import patchUser from "@/utils/api/users/patch-user";
import CategoryCard from "./category-card.component";
import constants from "../../login.constants";
import { ELoginModalType, useLoginStore } from "@/store/login.store";

const { categoryTitle, categoryText, signup, totalSteps } = constants;

const CategoryStep = () => {
  const { setLoginModal } = useLoginStore();
  const { user, setUser } = useUserStore();
  const { categories } = useMetaStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>(
    user?.category?.id,
  );

  const onSelect = (id: number) => () => {
    setError(false);
    selectedCategory === id
      ? setSelectedCategory(undefined)
      : setSelectedCategory(id);
  };

  const onUpdateCategory = async () => {
    setLoading(true);
    return patchUser({ category_id: selectedCategory })
      .then((res) => {
        setUser(res);
        setLoginModal(ELoginModalType.SUBCATEGORY);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const getServicesList = (category: ICategory) => {
    const servicesList =
      category.sub_categories?.map((category) => category.name) || [];
    return servicesList.join(", ");
  };

  return (
    <StepWrapper
      text={signup}
      stepNumber={5}
      totalSteps={totalSteps}
      onBack={() => setLoginModal(ELoginModalType.BUSINESS_DETAILS)}
      onNext={onUpdateCategory}
      isNextDisabled={!selectedCategory}
      isNextLoading={loading}
      error={error}
    >
      <>
        <TitleAndText title={categoryTitle} text={categoryText} />
        <View className={"w-full p-2 h-[70%] mb-1"}>
          <FlatList
            data={categories}
            contentContainerClassName={"py-2 gap-4"}
            renderItem={({ item }) => (
              <CategoryCard
                key={item.name}
                {...item}
                servicesList={getServicesList(item)}
                onPress={onSelect(item.id as number)}
                isSelected={selectedCategory === item.id}
              />
            )}
          />
        </View>
      </>
    </StepWrapper>
  );
};

export default CategoryStep;
