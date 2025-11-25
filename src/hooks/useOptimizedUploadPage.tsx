"use client";
import imageCompression from "browser-image-compression";
import { encode } from "@jsquash/jpeg";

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
    // maxWidthOrHeight: 2048,
    useWebWorker: true,
    initialQuality: quality || 0.7,
    alwaysKeepResolution: false,
  });
};

function fileToImageData(file: File): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject("Cannot get canvas context");
      ctx.drawImage(img, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      resolve(imageData);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

export const compressMainImageJS = async (file: File): Promise<File> => {
  if (file.size < 300 * 1024) return file;

  const imageData = await fileToImageData(file);

  const arrayBuffer = await encode(imageData, { quality: 70 });

  return new File([arrayBuffer], file.name, { type: "image/jpeg" });
};

export { createThumbnail, compressMainImage };
