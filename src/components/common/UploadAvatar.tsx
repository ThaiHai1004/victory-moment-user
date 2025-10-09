import { useTranslations } from "next-intl";
import NxButton from "./NxButton";
import { CameraAltOutlined as CameraIcon } from "@mui/icons-material";
import { ChangeEvent, useMemo, useState } from "react";
import { Area } from "react-easy-crop";
import AvatarCropDialog from "@/features/settings/components/AvatarCropDialog";

type IProps = {
  onChange: (file: File, preview: string) => void;
  loading: boolean;
  onClick?: () => void;
  onUploadAvatar?: (file: File) => Promise<void>;
};

const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", (error) => reject(error));
    image.src = url;
  });

async function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<Blob> {
  const image = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("No 2d context");
  }

  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        resolve(blob);
      }
    }, "image/jpeg");
  });
}

const UploadAvatar = ({ loading, onChange, onClick, onUploadAvatar}: IProps) => {
  const t = useTranslations("common");
  const [selectedImage, setSelectedImage] = useState<File>();
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [showCropDialog, setShowCropDialog] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    // const file = event.target.files[0];
    // const reader = new FileReader();
    // reader.onload = (e: ProgressEvent<FileReader>) => {
    //   setSelectedImage(file);
    //   onChange(file, window.URL.createObjectURL(file));
    // };
    // reader.readAsDataURL(file);
    const file = event.target.files[0];
    setSelectedImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setShowCropDialog(true);
  };

  const handleCropComplete = async (croppedArea: Area) => {
    if (!previewUrl || !selectedImage) return;

    const croppedBlob = await getCroppedImg(previewUrl, croppedArea);
    const croppedFile = new File([croppedBlob], selectedImage.name, {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
    if (onUploadAvatar) {
      onUploadAvatar(croppedFile);
    }

    onChange(croppedFile, URL.createObjectURL(croppedBlob));
    setShowCropDialog(false);
  };

  return (
    <>
      <NxButton
        variant="outlined"
        loading={loading}
        startIcon={<CameraIcon />}
        nxColor="black"
        sx={{ height: { xs: 32, sm: 48 } }}
      >
        {t("upload_avatar")}
        <input
          type="file"
          accept="image/png, image/gif, image/jpeg"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0,
            cursor: "pointer",
          }}
          onChange={handleImageChange}
        />
      </NxButton>
      <AvatarCropDialog
        open={showCropDialog}
        image={previewUrl}
        onClose={() => setShowCropDialog(false)}
        onConfirm={handleCropComplete}
        loading={uploading}
      />
    </>
  );
};

export default UploadAvatar;
