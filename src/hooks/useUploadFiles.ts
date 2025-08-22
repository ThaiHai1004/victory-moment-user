import GetFirebaseApp from "@/shared/firebase/firebase";
import { getDownloadURL, getStorage, ref, StorageError, uploadBytes } from "@firebase/storage";
import { useState } from "react";

export type UseUploadMultipleFilesOptions = {
  filePath: string;
};

const useUploadMultipleFiles = () => {
  const [uploading, setUploading] = useState(false);

  const getStoragePath = (pathOrUrl: string, file?: File) => {
    let storagePath = pathOrUrl;

    // If it's a full URL, extract the path between bucket domain and query params
    if (storagePath.startsWith("http")) {
      const url = new URL(storagePath);
      storagePath = decodeURIComponent(url.pathname.replace(/^\/+/, "")); // remove leading slash
    }

    // If it's a folder, append filename
    if (file && storagePath.endsWith("/")) {
      storagePath += file.name;
    }

    return storagePath;
  };

  const uploadFiles = async (pathFileName: string, files: File[]): Promise<(string | null)[]> => {
    if (!files || files.length === 0) {
      return Promise.resolve(["No files provided"]);
    }

    const storage = getStorage(GetFirebaseApp());
    setUploading(true);

    const uploadPromises = files.map(async (file) => {
      const storagePath = getStoragePath(pathFileName, file);

      const finalRef = ref(storage, storagePath);

      try {
        await uploadBytes(finalRef, file);
        const downloadUrl = await getDownloadURL(finalRef);
        return downloadUrl;
      } catch (err: any) {
        const error = err as StorageError;
        switch (error.code) {
          case "storage/object-not-found":
            return null;
          default:
            return null;
        }
      }
    });

    try {
      const results = await Promise.all(uploadPromises);
      return results;
    } finally {
      setUploading(false);
    }
  };

  return {
    uploading,
    uploadFiles,
  };
};

export default useUploadMultipleFiles;
