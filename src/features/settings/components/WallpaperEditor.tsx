import { useEffect, useState, ChangeEvent, useCallback } from "react";
import { Box, Typography, CircularProgress, Slider } from "@mui/material";
import { useTranslations } from "next-intl";
import { IAvatarData } from "@/types/models/user";
import Cropper, { Area } from "react-easy-crop";
import NxDialog from "@/components/common/NxDialog";
import GalleryRoundIcon from "@/components/icon/GalleryRoundIcon";
import backgroundPersonal from "../../../../public/images/background-personal.jpg";
import { styled } from "@mui/system";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface WallpaperEditorProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (wallpaperData: IAvatarData) => Promise<void>;
  defaultWallpaper?: string;
  loading: boolean;
}

const LoadingContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "24px 0",
});

const WallpaperContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
});

const WallpaperDescription = styled(Typography)({
  marginBottom: '16px',
  textAlign: "left",
  color: 'rgba(0, 0, 0, 0.6)' // Thay thế theme.palette.text.secondary
});

const WallpaperGrid = styled(Box)(({ theme }) => ({
  display: "flex",
  marginBottom: 16,
  gap: 16,
  [theme.breakpoints.down("sm")]: {
    gap: 8,
  },
}));

interface WallpaperItemProps {
  selected?: boolean;
}

const WallpaperItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "selected",
})<WallpaperItemProps>(({ selected }) => ({
  position: "relative",
  width: "96px",
  height: "96px",
  borderRadius: "8px",
  overflow: "hidden",
  border: selected ? "2px solid #BB2649" : "2px solid transparent",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const WallpaperOverlay = styled(Box)({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  pointerEvents: "none",
});

const CheckmarkCircle = styled(Box)({
  width: "32px",
  height: "32px",
  borderRadius: "50%",
  backgroundColor: "#BB2649",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const CheckmarkText = styled("span")({
  color: "white",
  fontSize: "18px",
});

const UploadWallpaperBox = styled("label")({
  height: "96px",
  width: "96px",
  borderRadius: "8px",
  border: "1px solid #E0E2E5",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backgroundColor: "#FFFFFF",
});

const CropperContainer = styled(Box)({
  width: "100%",
  height: 300,
  position: "relative",
  marginBottom: 16,
});

const SliderContainer = styled(Box)({
  padding: "0 16px",
  marginBottom: 16,
});

export default function WallpaperEditor({ open, onClose, onConfirm, defaultWallpaper, loading }: WallpaperEditorProps) {
  const tChangeWallpaper = useTranslations("common.change_wallpaper");
  const [wallpaperUrls, setWallpaperUrls] = useState<string[]>([]);
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [selectedWallpaper, setSelectedWallpaper] = useState({
    index: 0,
    url: "",
  });
  const [wallpaperData, setWallpaperData] = useState<IAvatarData>({
    file: null,
    preview: "",
  });
  const [scaleDialogImg, setScaleDialogImg] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const onCropComplete = useCallback((croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener("load", () => resolve(image));
      image.addEventListener("error", (error) => reject(error));
      image.src = url;
    });

  const getCroppedImg = async (imageSrc: string, pixelCrop: Area): Promise<Blob> => {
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
      pixelCrop.height
    );

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error("Canvas is empty"));
          return;
        }
        resolve(blob);
      }, "image/jpeg");
    });
  };

  const findWallpaperSelection = (targetUrl: string, urls: string[]) => {
  const foundIndex = urls.findIndex(url => url === targetUrl);
  return foundIndex !== -1 
    ? { index: foundIndex + 1, url: urls[foundIndex] }
    : { index: 0, url: "" };
};

  useEffect(() => {
    const configurations = JSON.parse(localStorage.getItem("configurations") ?? "[]");
    const wallpaperConfig = configurations.find((item: any) => item.key === "default_wallpaper");
    if (wallpaperConfig && wallpaperConfig.value) {
      try {
        const urls = JSON.parse(wallpaperConfig.value);
        setWallpaperUrls(urls);
        setSelectedWallpaper(findWallpaperSelection(profile?.wallpaperUrl || "", urls));
      } catch {
        setWallpaperUrls([]);
      }
    }
  }, [profile?.wallpaperUrl]);

  const handleCancel = () => {
    setScaleDialogImg(false);
    setSelectedWallpaper(findWallpaperSelection(profile?.wallpaperUrl || "", wallpaperUrls));
    setWallpaperData({ file: null, preview: "" });
    onClose();
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSelectedWallpaper({ index: 0, url: "" });
    if (!event.target.files) {
      return;
    }
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setWallpaperData({ file: file, preview: window.URL.createObjectURL(file) });
    };
    reader.readAsDataURL(file);
    setScaleDialogImg(true);
  };

  const handleConfirm = async () => {
    let dataToSend;
    if (selectedWallpaper.index === 1 || selectedWallpaper.index === 2) {
      dataToSend = { file: null, preview: selectedWallpaper.url };
    } else if(scaleDialogImg && croppedAreaPixels && wallpaperData.preview) {
      try {
        const croppedBlob = await getCroppedImg(wallpaperData.preview, croppedAreaPixels);
        const croppedFile = new File([croppedBlob], wallpaperData.file?.name || "wallpaper.jpg", {
          type: "image/jpeg",
        });
        dataToSend = { file: croppedFile, preview: URL.createObjectURL(croppedBlob) };
      } catch (error) {
        console.error("Error cropping image:", error);
        dataToSend = wallpaperData;
      }

    } else {
      dataToSend = wallpaperData;
    }
    await onConfirm(dataToSend);
    setScaleDialogImg(false);
  };

  return (
    <NxDialog
      open={open}
      onClose={handleCancel}
      title={tChangeWallpaper("title")}
      confirmText={tChangeWallpaper("apply")}
      closeText={tChangeWallpaper("cancel")}
      loading={loading}
      onConfirm={handleConfirm}
      slotProps={{
        dialogContent: {
          sx: { pt: 0, pb: 1 },
        },
      }}
      isModelWallpaper={true}
    >
      {loading ? (
        <LoadingContainer>
          <CircularProgress />
        </LoadingContainer>
      ) : !scaleDialogImg ? (
        <WallpaperContainer>
          <WallpaperDescription variant="body2">{tChangeWallpaper("description")}</WallpaperDescription>

          <WallpaperGrid>
            <WallpaperItem
              selected={selectedWallpaper.index === 1}
              onClick={() => setSelectedWallpaper({ index: 1, url: wallpaperUrls[0] })}
            >
              <img
                src={wallpaperUrls[0] || backgroundPersonal.src}
                alt="Wallpaper 1"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {selectedWallpaper.index === 1 && (
                <WallpaperOverlay>
                  <CheckmarkCircle>
                    <CheckmarkText>✓</CheckmarkText>
                  </CheckmarkCircle>
                </WallpaperOverlay>
              )}
            </WallpaperItem>

            <WallpaperItem
              selected={selectedWallpaper.index === 2}
              onClick={() => setSelectedWallpaper({ index: 2, url: wallpaperUrls[1] })}
            >
              <img
                src={wallpaperUrls[1] || "/images/wallpaper-2.jpg"}
                alt="Wallpaper 2"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              {selectedWallpaper.index === 2 && (
                <WallpaperOverlay>
                  <CheckmarkCircle>
                    <CheckmarkText>✓</CheckmarkText>
                  </CheckmarkCircle>
                </WallpaperOverlay>
              )}
            </WallpaperItem>

            <UploadWallpaperBox htmlFor="upload-wallpaper">
              <GalleryRoundIcon sx={{ fontSize: 32, mb: 1 }} />
              <Typography variant="caption" color="text.secondary">
                {tChangeWallpaper("upload_photo")}
              </Typography>
              <input
                id="upload-wallpaper"
                type="file"
                accept="image/png, image/gif, image/jpeg"
                style={{ display: "none" }}
                onChange={handleImageChange}
              />
            </UploadWallpaperBox>
          </WallpaperGrid>
        </WallpaperContainer>
      ) : (
        <>
          <WallpaperDescription variant="body2">{tChangeWallpaper("description_scale")}</WallpaperDescription>
          <CropperContainer>
            <Cropper
              image={wallpaperData.preview}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="rect"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </CropperContainer>
          <SliderContainer>
            <Slider min={1} max={3} step={0.01} value={zoom} onChange={(_, value) => setZoom(value as number)} />
          </SliderContainer>
        </>
      )}
    </NxDialog>
  );
}
