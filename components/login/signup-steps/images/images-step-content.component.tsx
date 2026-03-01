import { useEffect } from "react";
import { FlatList, View } from "react-native";
import { ImagePickerAsset } from "expo-image-picker";
import { useUserStore } from "@/store/user.store";
import InputField from "@/styles/input-fields/input-field.component";
import { Text } from "@/styles/text.component";
import ImageUploader from "@/styles/image-uploader.component";
import { IImage, IUser, IUserRequest } from "@/shared/types";
import constants from "../../login.constants";

const { logo, addImages, socialFields } = constants;

export interface IFiles {
  profile: null | ImagePickerAsset | IImage;
  attachments: (ImagePickerAsset | IImage)[];
}

interface Props {
  files: IFiles;
  setFiles: React.Dispatch<React.SetStateAction<IFiles>>;
  signupRequest: IUserRequest;
  setSignupRequest: React.Dispatch<React.SetStateAction<IUserRequest>>;
}

const ImagesStepContent = ({
  files,
  setFiles,
  signupRequest,
  setSignupRequest,
}: Props) => {
  const { user } = useUserStore();

  const images = files.attachments?.length ? files.attachments : [];
  const imagesData = images.concat(
    Array(5 - images.length).fill({} as ImagePickerAsset),
  );

  useEffect(() => {
    setFiles({
      profile: user?.profile ?? null,
      attachments: user?.images ?? [],
    });
  }, [user]);

  const onFieldChange = (field: string) => (text: string) => {
    setSignupRequest({ ...signupRequest, [field]: text });
  };

  const updateAttachments = (index: number, image: ImagePickerAsset | null) => {
    let newAttachments = [...files.attachments];
    if (image) {
      newAttachments.push(image);
    } else {
      newAttachments = newAttachments.filter((_, i) => i !== index);
    }
    setFiles((prev) => ({ ...prev, attachments: newAttachments }));
  };

  const onChooseImage =
    (index?: number) =>
    async (image: ImagePickerAsset | null | ImagePickerAsset[]) => {
      const isAttachments = index !== undefined;

      if (Array.isArray(image)) {
        setFiles((prev) => ({
          ...prev,
          attachments: [...prev.attachments, ...image],
        }));
      } else if (isAttachments) {
        updateAttachments(index, image);
      } else {
        setFiles((prev) => ({ ...prev, profile: image }));
      }
    };

  return (
    <View className={"flex gap-3"}>
      <Text text={logo} semiBold />
      <ImageUploader
        onChooseImage={onChooseImage()}
        image={
          (files?.profile as ImagePickerAsset)?.uri ??
          (files?.profile as IImage)?.url ??
          ""
        }
      />
      <Text text={addImages} semiBold />
      <FlatList
        data={imagesData}
        contentContainerClassName={"pt-2 gap-2"}
        horizontal
        className={"overflow-visible"}
        style={{ direction: "ltr" }}
        inverted
        renderItem={({ item, index }) => {
          const key = signupRequest?.attachments?.length ?? 0;
          return (
            <ImageUploader
              small
              image={(item as ImagePickerAsset).uri || (item as IImage).url}
              onChooseImage={onChooseImage(item ? index : key)}
              selectionLimit={5 - (files.attachments?.length || 0)}
            />
          );
        }}
      />
      {socialFields.map((field) => {
        return (
          <InputField
            key={field.key}
            label={field.label}
            placeholder={field.placeholder}
            onChange={onFieldChange(field.key)}
            value={
              (signupRequest?.[field.key as keyof IUserRequest] as string) ??
              user?.[field.key as keyof IUser] ??
              ""
            }
          />
        );
      })}
    </View>
  );
};

export default ImagesStepContent;
