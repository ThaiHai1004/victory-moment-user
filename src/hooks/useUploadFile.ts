import GetFirebaseApp from "@/shared/firebase/firebase";
import { getDownloadURL, getStorage, ref, StorageError, uploadBytes } from "@firebase/storage";
import { useState } from "react";

export type UseUploadFileOptions = {
  filePath: string;
};

const useUploadFile = () => {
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

  const uploadFile = async (pathFileName: string, file?: File): Promise<string | null> => {
    if (!file) {
      return Promise.resolve("File not found");
    }

    const storage = getStorage(GetFirebaseApp());
    const storagePath = getStoragePath(pathFileName, file);
    const finalRef = ref(storage, storagePath);

    setUploading(true);

    try {
      await uploadBytes(finalRef, file);
      const downloadUrl = await getDownloadURL(finalRef);
      return downloadUrl;
    } catch (err: any) {
      const error = err as StorageError;
      switch (error.code) {
        case "storage/object-not-found":
          return "";
        // throw new Error("The storage bucket hasn't been active yet");
        default:
          return "";
        // throw new Error(error.message);
      }
    } finally {
      setUploading(false);
    }
  };

  return {
    uploading,
    uploadFile,
  };
};

export default useUploadFile;
