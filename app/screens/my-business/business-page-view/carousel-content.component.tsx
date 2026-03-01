import { Image, View } from "react-native";
import { Href, router } from "expo-router";
import TiktokIcon from "@/assets/icons/tiktok-icon.svg";
import InstagramIcon from "@/assets/icons/instagram-icon.svg";
import FacebookIcon from "@/assets/icons/facebook-icon.svg";
import LinkIcon from "@/assets/icons/link-icon.svg";

interface Props {
  logo: string;
  tiktok?: string;
  instagram?: string;
  facebook?: string;
}

const CarouselContent = ({ logo, tiktok, instagram, facebook }: Props) => {
  const onGetShareLink = () => {
    // TODO
  };

  const onLinkPress = (link: string) => () => router.push(link as Href);

  return (
    <View
      className={
        "absolute bottom-3 right-3 left-3 flex flex-row justify-between"
      }
    >
      <Image
        source={{ uri: logo }}
        className={"w-24 h-24 rounded-full border-primary border-2"}
      />
      <View className={"flex flex-row gap-2 self-end"}>
        {tiktok && <TiktokIcon onPress={onLinkPress(tiktok)} />}
        {instagram && <InstagramIcon onPress={onLinkPress(instagram)} />}
        {facebook && <FacebookIcon onPress={onLinkPress(facebook)} />}
        <LinkIcon onPress={onGetShareLink} />
      </View>
    </View>
  );
};

export default CarouselContent;
