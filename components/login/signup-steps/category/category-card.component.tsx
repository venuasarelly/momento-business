import { IImage } from "@/shared/types";
import ShowMoreCardCard from "@/styles/show-more-card.component";
import { Text } from "@/styles/text.component";
import { View } from "react-native";
import constants from "../../login.constants";

const { servicesLike } = constants;

interface Props {
  name: string;
  image?: IImage;
  servicesList: string;
  isSelected: boolean;
  onPress: () => void;
}

const CategoryCard = ({
  name,
  image,
  servicesList,
  isSelected,
  onPress,
}: Props) => {
  return (
    <ShowMoreCardCard
      isSelected={isSelected}
      name={name}
      onPress={onPress}
      image={image}
      showMoreContent={
        <View>
          <Text text={servicesLike(name)} semiBold size={"text-xs"} />
          <Text text={servicesList} size={"text-xs"} />
        </View>
      }
    />
  );
};

export default CategoryCard;
