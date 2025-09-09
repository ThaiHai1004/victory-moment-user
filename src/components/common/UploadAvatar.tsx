import { useTranslations } from "next-intl";
import NxButton from "./NxButton";
import { CameraAltOutlined as CameraIcon } from "@mui/icons-material";
import { ChangeEvent, useMemo, useState } from "react";

type IProps = {
  onChange: (file: File, preview: string) => void;
  loading: boolean;
};

const UploadAvatar = ({ loading, onChange }: IProps) => {
  const t = useTranslations("common");

  const [selectedImage, setSelectedImage] = useState<File>();
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) {
      return;
    }
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: ProgressEvent<FileReader>) => {
      setSelectedImage(file);
      onChange(file, window.URL.createObjectURL(file));
    };
    reader.readAsDataURL(file);
  };

  return (
    <NxButton variant="outlined" loading={loading} startIcon={<CameraIcon />} nxColor="black">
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
  );
};

export default UploadAvatar;
