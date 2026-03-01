import { useEffect, useState, useRef } from "react";
import { FlatList, TextInput, View } from "react-native";
import FilterTagList from "@/styles/filters/filter-tag-list.component";
import Button, { EButtonType } from "@/styles/buttons/button.component";
import FilterTag from "@/styles/filters/filter-tag.component";
import { useUserStore } from "@/store/user.store";
import { useMetaStore } from "@/store/meta.store";
import { useLoginStore } from "@/store/login.store";
import { IItem, IServiceFull, IServiceRequest } from "@/shared/types";
import constants from "../../login.constants";
import Service from "./service.component";
import SelectSubcategoriesDrawer from "./select-subcategories-drawer.component";

const { addService } = constants;

interface Props {
  servicesRequest: IServiceFull[];
  setServicesRequest: React.Dispatch<React.SetStateAction<IServiceFull[]>>;
  setFocusedInputRef?: React.Dispatch<
    React.SetStateAction<React.RefObject<TextInput> | undefined>
  >;
}

const ServicesStepContent = ({
  servicesRequest,
  setServicesRequest,
  setFocusedInputRef,
}: Props) => {
  const {
    selectedSubcategories,
    services,
    fetchServices,
    setSelectedSubcategories,
  } = useLoginStore();
  const { user } = useUserStore();
  const { categories } = useMetaStore();
  const [selectedSubcategory, setSelectedSubcategory] = useState<IItem>();
  const [selectCategoriesOpen, setSelectCategoriesOpen] = useState(false);
  const flatListRef = useRef<FlatList>(null);
  const prevSelectedSubcategoriesRef = useRef<number[]>([]);

  const userCategory = user?.category;
  const userSubcategories = categories
    .find((category) => category.id === userCategory?.id)
    ?.sub_categories?.filter((item) =>
      selectedSubcategories?.includes(item.id),
    );
  const serviceTypesOptions = userSubcategories?.find(
    (sub) => sub.id === selectedSubcategory?.id,
  )?.sub_categories!;
  const servicesToShow = services?.filter(
    (item) => item.category.parent.id === selectedSubcategory?.id,
  );
  !servicesToShow?.length && servicesToShow?.push({} as IServiceFull);

  useEffect(() => {
    userSubcategories &&
      !selectedSubcategory &&
      setSelectedSubcategory(userSubcategories?.[0]);
  }, [userSubcategories]);

  useEffect(() => {
    calcSelectedSubcategories();
  }, [services]);

  // Add empty service when a subcategory is selected and has no services
  useEffect(() => {
    if (!selectedSubcategory?.id || !serviceTypesOptions?.length) return;

    setServicesRequest((prevServices) => {
      const servicesForSubcategory = prevServices.filter(
        (item) =>
          item?.category?.parent?.id === selectedSubcategory.id &&
          !(item as IServiceRequest)._destroy,
      );

      if (servicesForSubcategory.length === 0) {
        const newServices = [...prevServices];
        newServices.unshift({
          //@ts-ignore
          id: "new" + new Date().getTime(),
          //@ts-ignore
          category: { parent: { id: selectedSubcategory.id } },
          category_id: serviceTypesOptions[0].id,
          requires_intro_call: false,
        } as IServiceFull);
        return newServices;
      }

      return prevServices;
    });
  }, [selectedSubcategory?.id, serviceTypesOptions]);

  // Add empty service when a new subcategory is added and has no services
  useEffect(() => {
    if (!selectedSubcategories.length) {
      prevSelectedSubcategoriesRef.current = selectedSubcategories;
      return;
    }

    const prevSelected = prevSelectedSubcategoriesRef.current;
    const newlyAddedSubcategories = selectedSubcategories.filter(
      (id) => !prevSelected.includes(id),
    );

    if (newlyAddedSubcategories.length === 0) {
      prevSelectedSubcategoriesRef.current = selectedSubcategories;
      return;
    }

    const userCategory = user?.category;
    const allUserSubcategories = categories
      .find((category) => category.id === userCategory?.id)
      ?.sub_categories;

    setServicesRequest((prevServices) => {
      let updatedServices = [...prevServices];
      let hasChanges = false;

      newlyAddedSubcategories.forEach((subcategoryId) => {
        const subcategory = allUserSubcategories?.find((sub) => sub.id === subcategoryId);
        if (!subcategory) return;

        const serviceTypesForSubcategory = subcategory.sub_categories;
        if (!serviceTypesForSubcategory?.length) return;

        const servicesForSubcategory = updatedServices.filter(
          (item) =>
            item?.category?.parent?.id === subcategoryId &&
            !(item as IServiceRequest)._destroy,
        );

        if (servicesForSubcategory.length === 0) {
          updatedServices.unshift({
            //@ts-ignore
            id: "new" + new Date().getTime() + subcategoryId,
            //@ts-ignore
            category: { parent: { id: subcategoryId } },
            category_id: serviceTypesForSubcategory[0].id,
            requires_intro_call: false,
          } as IServiceFull);
          hasChanges = true;
        }
      });

      return hasChanges ? updatedServices : prevServices;
    });

    prevSelectedSubcategoriesRef.current = selectedSubcategories;
  }, [selectedSubcategories, user, categories]);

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

  const updateService =
    (index: number) => (field: string, value: string | boolean | number) => {
      const newServices = [...servicesRequest];
      newServices[index] = { ...newServices[index], [field]: value };
      setServicesRequest(newServices);
    };

  const onOpenSelectSubcategories = () => setSelectCategoriesOpen(true);

  const onDeleteService = (index: number, id: number) => () => {
    if (isNaN(id)) {
      const newServices = [...servicesRequest].filter((item) => item.id !== id);
      setServicesRequest(newServices);
    } else {
      updateService(index)("_destroy", true);
    }
  };

  const onAddService = () => {
    const newServices = [...servicesRequest];
    newServices.unshift({
      //@ts-ignore
      id: "new" + new Date().getTime(),
      //@ts-ignore
      category: { parent: { id: selectedSubcategory?.id } },
      category_id: serviceTypesOptions[0].id,
    });
    setServicesRequest(newServices);

    setTimeout(() => {
      flatListRef.current?.scrollToOffset({
        offset: 0,
        animated: true,
      });
    }, 100);
  };

  return (
    <View className={"h-5/6"}>
      <View className={"flex flex-row gap-2 items-center"}>
        <FilterTagList
          filters={userSubcategories}
          setSelectedFilter={setSelectedSubcategory}
          selectedFilter={selectedSubcategory ?? userSubcategories?.[0]}
        />
        <FilterTag
          id={-1}
          isSelected={false}
          onPress={onOpenSelectSubcategories}
          name={"+"}
        />
      </View>
      <View className={"flex-1 w-full p-2"}>
        <FlatList
          ref={flatListRef}
          data={servicesRequest}
          showsVerticalScrollIndicator={true}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
          renderItem={({ item, index }) => {
            if (
              item?.category.parent.id !== selectedSubcategory?.id ||
              !!(item as IServiceRequest)._destroy
            )
              return <></>;

            return (
              <Service
                service={item}
                serviceTypes={serviceTypesOptions}
                setService={updateService(index)}
                onDelete={onDeleteService(index, item.id)}
                setFocusedInputRef={setFocusedInputRef}
              />
            );
          }}
        />
      </View>
      <Button
        type={EButtonType.GHOST_PRIMARY}
        label={addService}
        onPress={onAddService}
        className={"p-0"}
      />
      <SelectSubcategoriesDrawer
        isOpen={selectCategoriesOpen}
        onClose={() => setSelectCategoriesOpen(false)}
      />
    </View>
  );
};

export default ServicesStepContent;
