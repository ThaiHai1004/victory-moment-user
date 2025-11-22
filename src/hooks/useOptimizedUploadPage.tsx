"use client";
import { isIOS } from "@/utils/browser";
import imageCompression from "browser-image-compression";

const createThumbnail = (file: File, size: number = 300): Promise<File> => {
  return imageCompression(file, {
    maxSizeMB: 0.3,
    maxWidthOrHeight: size,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.7,
  });
};

const compressMainImage = (file: File, size?: number, quality?: number): Promise<File> => {
  return imageCompression(file, {
    maxSizeMB: size || 1,
    ...(isIOS()
      ? {
          maxWidthOrHeight: 2048,
        }
      : {}),
    maxWidthOrHeight: 2048,
    // useWebWorker: !isIOS(),
    useWebWorker: false,
    initialQuality: quality || 0.7,
    alwaysKeepResolution: false,
  });
};

export { createThumbnail, compressMainImage };
