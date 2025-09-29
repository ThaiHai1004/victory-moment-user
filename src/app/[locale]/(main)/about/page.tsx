// 'use client';

// import { Link } from '@/i18n/navigation';
// import { RootState } from '@/store/store';
// import { useTranslations } from 'next-intl';
// import { useSelector } from 'react-redux';

// export default function AboutPage() {
//   const t = useTranslations('AboutPage');
//   const profile = useSelector((state: RootState) => state.authUser.current);

//   console.log('profile ===>', profile);

//   return (
//     <div>
//       <h1>{t('title')}</h1>
//       <Link href="/about">{t('des')}</Link>
//     </div>
//   );
// }
"use client";

import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import imageCompression from "browser-image-compression";
import { useState } from "react";
import { toast } from "react-toastify";

export const createThumbnail = (file: File, size: number = 300): Promise<File> => {
  return imageCompression(file, {
    maxSizeMB: 0.3,
    maxWidthOrHeight: size,
    useWebWorker: true,
    fileType: "image/webp",
    initialQuality: 0.7,
  });
};

export const compressMainImage = (file: File): Promise<File> => {
  return imageCompression(file, {
    maxSizeMB: 5,
    // maxWidthOrHeight: 2048,
    useWebWorker: true,
    initialQuality: 0.9,
    alwaysKeepResolution: true,
  });
};

export default function OptimizedUploadPage() {
  const [loading, setLoading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<Array<{ thumbnail: string; fullSize: string; name: string }>>(
    [],
  );
  const { uploadFiles } = useUploadMultipleFiles();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setLoading(true);
    try {
      const fileArray = Array.from(files);

      const processedFiles = await Promise.all(
        fileArray.map(async (file) => {
          const [thumbnail, fullSize] = await Promise.all([createThumbnail(file), compressMainImage(file)]);
          return { original: file, thumbnail, fullSize, name: file.name };
        }),
      );

      const allFilesToUpload: string[] = [];
      processedFiles.forEach(({ name }) => {
        allFilesToUpload.push(`thumbnails/${name}`);
        allFilesToUpload.push(`images/${name}`);
      });

      const results = await withMutation(generatedSignedUrl)({
        variables: { data: { objects: allFilesToUpload } },
      });

      if (!results.generateSignedUrl?.urls?.length) {
        toast.error("Không lấy được signed URL");
        setLoading(false);
        return;
      }

      const uploadPromises: Promise<string>[] = [];

      processedFiles.forEach(({ thumbnail, fullSize }, index) => {
        const thumbnailUrlIndex = index * 2;
        const fullSizeUrlIndex = index * 2 + 1;

        const thumbnailUrl = results.generateSignedUrl?.urls?.[thumbnailUrlIndex]?.download;
        if (thumbnailUrl) {
          uploadPromises.push(uploadFiles(thumbnailUrl, [thumbnail]).then((res) => res[0] ?? ""));
        }

        const fullSizeUrl = results.generateSignedUrl?.urls?.[fullSizeUrlIndex]?.download;
        if (fullSizeUrl) {
          uploadPromises.push(
            uploadFiles(fullSizeUrl, [fullSize]).then((res) => res[0] ?? "")
          );
        }
      });

      const uploadedUrls = await Promise.all(uploadPromises);

      const organizedResults = processedFiles
        .map((file, index) => ({
          thumbnail: uploadedUrls[index * 2] || "",
          fullSize: uploadedUrls[index * 2 + 1] || "",
          name: file.name,
        }))
        .filter((r) => r.thumbnail && r.fullSize);

      setUploadedImages(organizedResults);
      toast.success(`Upload thành công ${organizedResults.length} ảnh!`);
    } catch (err: any) {
      toast.error("Upload lỗi: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Test Upload Ảnh với Thumbnail + Full Quality</h1>

      <div className="mb-6">
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleUpload}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 
                     file:rounded-full file:border-0 file:text-sm file:font-semibold 
                     file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {loading && <div className="mt-2 text-blue-600">Đang xử lý và upload ảnh...</div>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {uploadedImages.map((image, index) => (
          <ImageCard
            key={`${image.name}-${index}`}
            thumbnail={image.thumbnail}
            fullSize={image.fullSize}
            name={image.name}
          />
        ))}
      </div>
    </div>
  );
}

function ImageCard({ thumbnail, fullSize, name }: { thumbnail: string; fullSize: string; name: string }) {
  const [showFullSize, setShowFullSize] = useState(false);
  const [fullSizeLoaded, setFullSizeLoaded] = useState(false);

  const handleViewFullSize = () => {
    setShowFullSize(true);
    if (!fullSizeLoaded) {
      const img = new Image();
      img.onload = () => setFullSizeLoaded(true);
      img.src = fullSize;
    }
  };

  return (
    <div className="border rounded-lg overflow-hidden shadow-sm">
      {/* Thumbnail */}
      <div className="relative group cursor-pointer" onClick={handleViewFullSize}>
        <img
          src={thumbnail}
          alt={name}
          className="w-full h-48 object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 
                        transition-all flex items-center justify-center"
        >
          <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">Xem ảnh gốc</span>
        </div>
      </div>

      {/* Thông tin ảnh */}
      <div className="p-3">
        <p className="text-sm font-medium text-gray-800 truncate">{name}</p>
        <div className="mt-2 space-y-2 text-xs">
          <div>
            <span className="font-semibold">Thumbnail URL:</span>
            <a href={thumbnail} target="_blank" rel="noopener noreferrer" className="block text-blue-600 break-all">
              {thumbnail}
            </a>
          </div>
          <div>
            <span className="font-semibold">Full-size URL:</span>
            <a href={fullSize} target="_blank" rel="noopener noreferrer" className="block text-blue-600 break-all">
              {fullSize}
            </a>
          </div>
        </div>
      </div>

      {/* Modal full size */}
      {showFullSize && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center 
                     z-50 p-4"
          onClick={() => setShowFullSize(false)}
        >
          <div className="max-w-4xl max-h-full relative">
            <button
              onClick={() => setShowFullSize(false)}
              className="absolute top-2 right-2 text-white bg-black bg-opacity-50 
                         rounded-full w-8 h-8 flex items-center justify-center hover:bg-opacity-75"
            >
              ×
            </button>
            {fullSizeLoaded ? (
              <img src={fullSize} alt={name} className="max-w-full max-h-full object-contain" />
            ) : (
              <div className="flex items-center justify-center text-white">Đang tải ảnh chất lượng cao...</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
import { encode } from "blurhash";

export const encodeImageToBlurhash = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = 32 / Math.max(image.width, image.height);
        canvas.width = image.width * scale;
        canvas.height = image.height * scale;

        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("Không thể lấy context 2d"));

        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);

        const hash = encode(imageData.data, imageData.width, imageData.height, 4, 4);
        resolve(hash);
      };
      image.onerror = (err) => reject(err);
      image.src = reader.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};