import { ImagePickerAsset } from "expo-image-picker";
import getPresignedUrls from "./api/file/presigned-urls";
import uploadS3File from "./api/file/upload-s3-file";

const uploadFiles = async (fileAttachments: ImagePickerAsset[]) => {
  const fileNames = fileAttachments.map(
    (fileAttachment) => fileAttachment.fileName ?? "",
  );

  const presignedUrls = await getPresignedUrls(fileNames);

  const uploadFilesPromises = presignedUrls.map((presignedUrl, index) =>
    uploadS3File(presignedUrl.url, fileAttachments[index]),
  );

  await Promise.all(uploadFilesPromises);

  return presignedUrls.map((presignedUrl) => presignedUrl.key);
};

export default uploadFiles;
