import { ImagePickerAsset } from "expo-image-picker";
import * as ImageManipulator from "expo-image-manipulator";
import * as FileSystem from "expo-file-system";

const MAX_SIZE_MB = 1;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

export const compressImageTo1MB = async (
  asset: ImagePickerAsset,
): Promise<ImagePickerAsset> => {
  try {
    // Validate input
    if (!asset || !asset.uri) {
      console.warn("Invalid asset provided to compression");
      return asset;
    }

    // Check if the URI is accessible first
    const isAccessible = await isUriAccessible(asset.uri);
    if (!isAccessible) {
      console.warn("Asset URI is not accessible:", asset.uri);
      return asset;
    }

    const originalSize = asset.fileSize || 0;

    // If file size is already under 1MB or unknown, return as is
    if (originalSize > 0 && originalSize <= MAX_SIZE_BYTES) {
      return asset;
    }

    // If no file size is available, get it from the file system
    let actualSize = originalSize;
    if (!actualSize) {
      actualSize = await getFileSize(asset.uri);
      if (actualSize <= MAX_SIZE_BYTES) {
        return { ...asset, fileSize: actualSize };
      }
    }

    const qualityLevels = [0.8, 0.6, 0.4, 0.3, 0.2, 0.1, 0.05];
    let compressedAsset = asset;

    for (const quality of qualityLevels) {
      try {
        const result = await ImageManipulator.manipulateAsync(asset.uri, [], {
          compress: quality,
          format: ImageManipulator.SaveFormat.JPEG,
        });

        // Validate the result
        if (!result || !result.uri) {
          console.warn(`Invalid compression result at quality ${quality}`);
          continue;
        }

        const newFileSize = await getFileSize(result.uri);

        compressedAsset = {
          ...asset,
          uri: result.uri,
          width: result.width,
          height: result.height,
          fileSize: newFileSize,
        };

        if (newFileSize <= MAX_SIZE_BYTES) {
          break;
        }
      } catch (manipulationError) {
        // If compression at this quality fails, try the next quality level
        console.warn(`Image compression failed at quality ${quality}:`, manipulationError);
        continue;
      }
    }

    return compressedAsset;
  } catch (error) {
    console.error("Image compression failed:", error);
    // Return original asset if compression fails completely
    return asset;
  }
};

const isUriAccessible = async (uri: string): Promise<boolean> => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(uri);
    return fileInfo.exists;
  } catch (error) {
    console.warn("Failed to check URI accessibility:", error);
    return false;
  }
};

const getFileSize = async (uri: string): Promise<number> => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(uri);
    if (fileInfo.exists && fileInfo.size !== undefined) {
      return fileInfo.size;
    }
    return 0;
  } catch (error) {
    console.warn("Failed to get file size:", error);
    return 0;
  }
};

export const compressImagesTo1MB = async (
  assets: ImagePickerAsset[],
): Promise<ImagePickerAsset[]> => {
  try {
    const compressionPromises = assets.map((asset) => compressImageTo1MB(asset));
    return await Promise.all(compressionPromises);
  } catch (error) {
    console.error("Batch image compression failed:", error);
    // Return original assets if batch compression fails
    return assets;
  }
};

export const isImageUnder1MB = (asset: ImagePickerAsset): boolean => {
  if (!asset.fileSize) {
    return true;
  }
  return asset.fileSize <= MAX_SIZE_BYTES;
};

export const formatFileSize = (fileSize?: number): string => {
  if (!fileSize) return "Unknown size";

  const mb = fileSize / (1024 * 1024);
  const kb = fileSize / 1024;

  if (mb >= 1) {
    return `${mb.toFixed(1)} MB`;
  } else if (kb >= 1) {
    return `${kb.toFixed(0)} KB`;
  } else {
    return `${fileSize} bytes`;
  }
};
