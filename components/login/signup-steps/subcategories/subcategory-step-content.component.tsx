import { useEffect } from "react";
import { FlatList, Pressable, View } from "react-native";
import clsx from "clsx";
import shadows from "@/styles/theme/shadows";
import { ETextColor, Text } from "@/styles/text.component";
import { useUserStore } from "@/store/user.store";
import { useMetaStore } from "@/store/meta.store";
import { useLoginStore } from "@/store/login.store";
import constants from "../../login.constants";

const { subcategorySelected } = constants;

const SubcategoryStepContent = () => {
  const {
    services,
    fetchServices,
    selectedSubcategories,
    setSelectedSubcategories,
  } = useLoginStore();
  const { user } = useUserStore();
  const { categories } = useMetaStore();

  useEffect(() => {
    calcSelectedSubcategories();
  }, [services]);

  const calcSelectedSubcategories = () => {
    if (
      !!services &&
      !!Array.isArray(services) &&
      !!selectedSubcategories.length
    )
      return;

    if (!selectedSubcategories.length) {
      if (!services || !Array.isArray(services)) {
        fetchServices();
        return;
      }

      const presetSubcategories = services?.map(
        (service) => service.category.parent.id,
      );

      !!presetSubcategories && setSelectedSubcategories(presetSubcategories);
    }
  };

  const onSelect = (id: number) => () => {
    if (selectedSubcategories.includes(id)) {
      const filteredCategories = [...selectedSubcategories].filter(
        (item) => item !== id,
      );
      setSelectedSubcategories(filteredCategories);
    } else {
      setSelectedSubcategories([...selectedSubcategories, id]);
    }
  };

  const userCategory = user?.category;
  const userSubcategories = categories.find(
    (category) => category.id === userCategory?.id,
  )?.sub_categories;

  return (
    <>
      <Text
        text={subcategorySelected(new Set(selectedSubcategories).size)}
        color={ETextColor.SECONDARY}
      />
      <View className={"w-full p-2 h-[65%] mb-1"}>
        {userSubcategories && (
          <FlatList
            data={userSubcategories}
            contentContainerClassName={"py-2 gap-4"}
            renderItem={({ item }) => {
              const isSelected = selectedSubcategories.includes(item.id);

              return (
                <Pressable
                  className={clsx(
                    "flex bg-white rounded-3xl px-2 py-3 mx-1 border",
                    isSelected ? "border-primary" : "border-transparent",
                  )}
                  style={shadows.shadowSm}
                  onPress={onSelect(item.id)}
                >
                  <Text semiBold text={item.name} />
                </Pressable>
              );
            }}
          />
        )}
      </View>
    </>
  );
};

export default SubcategoryStepContent;
