import { ImagePickerAsset } from "expo-image-picker";

const uploadS3File = async (presignedUrl: string, file: ImagePickerAsset) => {
  const response = await fetch(file.uri);
  const blob = await response.blob();

  const contentType =
    file.type === "image" ? blob.type || "image/jpeg" : "image/jpeg";
  const headers: HeadersInit = {
    "Content-Type": contentType,
    "x-ms-blob-type": "BlockBlob",
  };

  if (file.fileSize) {
    headers["Content-Length"] = file.fileSize.toString();
  }

  return fetch(presignedUrl, {
    headers,
    method: "PUT",
    body: blob,
  });
};

export default uploadS3File;
