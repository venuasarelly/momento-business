import { Image, Pressable, View } from "react-native";
import clsx from "clsx";
import { ImagePickerAsset, launchImageLibraryAsync } from "expo-image-picker";
import { usePermissions } from "expo-media-library";
import tw from "tailwind-react-native-classnames";
import DeleteIcon from "@/assets/icons/delete-icon.svg";
import colors from "@/styles/theme/colors";
import shadows from "@/styles/theme/shadows";
import {
  compressImageTo1MB,
  compressImagesTo1MB,
} from "@/utils/image-compression";

const profilePlaceholder = require("@/assets/images/add-picture-placeholder.png");

interface Props {
  image?: string;
  onChooseImage: (image: ImagePickerAsset | null | ImagePickerAsset[]) => void;
  small?: boolean;
  selectionLimit?: number;
}

const ImageUploader = ({
  image,
  onChooseImage,
  small = false,
  selectionLimit,
}: Props) => {
  const [status, requestPermission] = usePermissions();

  const displayImage = image
    ? { ...profilePlaceholder, uri: image }
    : profilePlaceholder;

  const pickImageAsync = async () => {
    if (image) return;

    !status?.granted && (await requestPermission());

    const result = await launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsMultipleSelection: small,
      allowsEditing: !small,
      quality: 0.2,
      exif: false,
      selectionLimit,
    });

    if (!result.canceled) {
      try {
        let compressedAssets: ImagePickerAsset[];

        if (small && result.assets.length > 1) {
          compressedAssets = await compressImagesTo1MB(result.assets);
        } else {
          const compressed = await compressImageTo1MB(result.assets[0]);
          compressedAssets = [compressed];
        }

        if (small) {
          onChooseImage(compressedAssets);
        } else {
          onChooseImage(compressedAssets[0]);
        }
      } catch (error) {
        // Fallback to original logic if compression fails
        if (small) {
          onChooseImage(result.assets);
        } else {
          onChooseImage(result.assets[0]);
        }
      }
    }
  };

  const onDeleteImage = () => onChooseImage(null);

  return (
    <View
      className={clsx(
        "rounded-lg object-contain",
        small ? "h-20 w-20" : "h-28 w-28 ",
      )}
    >
      <Pressable onPressIn={pickImageAsync}>
        <Image
          source={displayImage}
          className={clsx(
            "rounded-lg object-contain",
            small ? "h-20 w-20" : "h-28 w-28 ",
          )}
        />
      </Pressable>
      {image && (
        <Pressable
          onPressIn={onDeleteImage}
          className={clsx(
            "absolute z-10 -top-2 -left-1 rounded-full bg-white w-[28px] h-[28px]",
          )}
          style={shadows.shadowMd}
        >
          <DeleteIcon
            width={22}
            height={22}
            color={colors.primary}
            style={tw.style("m-auto")}
          />
        </Pressable>
      )}
    </View>
  );
};

export default ImageUploader;
