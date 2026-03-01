import { ScrollView, View } from "react-native";
import Carousel from "@/styles/carousel/carousel.component";
import { ETextColor, Text } from "@/styles/text.component";
import RatingTag from "@/styles/tag/rating-tag.component";
import colors from "@/styles/theme/colors";
import HeartIcon from "@/assets/icons/heart-icon.svg";
import { useUserStore } from "@/store/user.store";
import constants from "./business-page.constants";
import CarouselContent from "./carousel-content.component";
import ServiceCard from "./service-card.component";
import BusinessInfo from "./business-info.component";

const { servicesTitle } = constants;

const BusinessPageView = () => {
  const { user } = useUserStore();

  const {
    name,
    rate,
    profile,
    instagram_link,
    tiktok_link,
    facebook_link,
    services_group_by_categories,
    images: gallery,
  } = user ?? {};

  return (
    <ScrollView className={"flex gap-4 bg-background"}>
      <View className={"relative"}>
        <Carousel gallery={gallery ?? []} />
        <CarouselContent
          tiktok={tiktok_link}
          instagram={instagram_link}
          facebook={facebook_link}
          logo={profile?.url!}
        />
      </View>
      <View className={"flex gap-4 p-3"}>
        <View className={"flex flex-row justify-between w-full"}>
          <View className={"flex flex-row gap-2"}>
            <Text text={name!} size={"text-xl"} bold />
            <RatingTag rate={rate ?? 0} />
          </View>
          <HeartIcon color={colors.primary} fill={colors.primary} />
        </View>
        <BusinessInfo business={user!} />
        <Text text={servicesTitle} size={"text-xl"} bold className={"px-2"} />
        <View className={"flex gap-2 mb-36"}>
          {services_group_by_categories?.map(
            ({ categoryName, categoryId, services }) => (
              <View className={"flex gap-2"} key={categoryId}>
                <Text
                  text={categoryName}
                  color={ETextColor.SECONDARY}
                  semiBold
                  className={"px-2"}
                />
                {services?.map((item) => (
                  <ServiceCard key={item.id} service={item} />
                ))}
              </View>
            ),
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default BusinessPageView;
