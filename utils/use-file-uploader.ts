import { ImagePickerAsset } from "expo-image-picker";
import uploadFiles from "./upload-files";

const useFileUploader = () => {
  const upload = (files: ImagePickerAsset[]) => {
    return uploadFiles(files).then((attachment_keys) => {
      const keys = attachment_keys;

      return keys.length ? keys : undefined;
    });
  };

  return { upload };
};

export default useFileUploader;
