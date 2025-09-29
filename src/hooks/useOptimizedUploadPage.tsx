"use client";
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

const compressMainImage = (file: File): Promise<File> => {
  return imageCompression(file, {
    maxSizeMB: 1,
    // maxWidthOrHeight: 2048,
    useWebWorker: true,
    initialQuality: 0.7,
    alwaysKeepResolution: false,
  });
};

export { createThumbnail, compressMainImage };