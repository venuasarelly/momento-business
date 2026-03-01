import { ImagePickerAsset } from "expo-image-picker";
import { IImage, IUserRequest } from "@/shared/types";
import useFileUploader from "@/utils/use-file-uploader";
import { IFiles } from "./images-step-content.component";

export const constructFilesToUpload = (files: IFiles) => {
  const filesToUpload = [];
  (files.profile as ImagePickerAsset)?.uri && filesToUpload.push(files.profile);
  const attachmentsToUpload = files.attachments?.filter(
    (file) => !!(file as ImagePickerAsset)?.uri,
  );
  filesToUpload.push(...attachmentsToUpload);

  return filesToUpload as ImagePickerAsset[];
};

export const constructImagesToSend = async (
  signupRequest: IUserRequest,
  filesToUpload: ImagePickerAsset[],
  files: IFiles,
) => {
  const { upload } = useFileUploader();
  const requestWithImages = { ...signupRequest };

  if (!!filesToUpload.length) {
    const keys = await upload(filesToUpload);

    const isProfileNew = (files.profile as ImagePickerAsset).uri;
    if (isProfileNew) {
      requestWithImages.profile = keys?.[0];
    }

    let keyIndex = isProfileNew ? 1 : 0;
    requestWithImages.attachments = files.attachments.map((item) => {
      if ((item as IImage)?.url) {
        return (item as IImage).key;
      } else {
        keyIndex += 1;
        return keys?.[keyIndex - 1]!;
      }
    });
  } else {
    requestWithImages.profile = (files.profile as IImage)?.key
      ? (files.profile as IImage)?.key
      : "";
    requestWithImages.attachments = files.attachments.map(
      (item) => (item as IImage).key,
    );
  }
  return requestWithImages;
};
