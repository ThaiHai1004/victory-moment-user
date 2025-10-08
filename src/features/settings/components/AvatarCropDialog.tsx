import NxButton from "@/components/common/NxButton";
import NxModal from "@/components/common/NxModal";
import { Box, Slider, styled, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { useState } from "react";
import Cropper, { Area, Point } from "react-easy-crop";
import { Add as AddIcon, Remove as RemoveIcon } from "@mui/icons-material";
import { StyledModalActionBox, StyledTitleModal } from "./components.style";

interface AvatarCropDialogProps {
  open: boolean;
  image: string;
  onClose: () => void;
  onConfirm: (cropArea: Area) => void;
  loading?: boolean;
}

const StyledSlider = styled(Slider)(({ theme }) => ({
  height: 4,
  padding: "13px 0",
  "& .MuiSlider-root": {
    padding: 0,
  },
  "& .MuiSlider-track": {
    height: 4,
    backgroundColor: "#0A68FF",
    border: "none",
  },
  "& .MuiSlider-rail": {
    height: 4,
    backgroundColor: "#0000001A",
    opacity: 1,
  },
  "& .MuiSlider-thumb": {
    height: 24,
    width: 24,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px 1px 4px rgba(20, 23, 24, 0.3)",
    "&:focus, &:hover, &.Mui-active, &.Mui-focusVisible": {
      boxShadow: "0px 2px 8px 2px rgba(20, 20, 20, 0.18)",
      background: "linear-gradient(135deg, #fff 60%, #e0e2e5 100%)",
    },
    "&:before": {
      display: "none",
    },
  },
}));

const ZoomButton = styled(Box)(({ theme }) => ({
  width: 24,
  height: 24,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid #E6E8EC",
  borderRadius: "50%",
  cursor: "pointer",
  color: "#777E90",
  "&:hover": {
    backgroundColor: "#E0E2E5",
  },
  "& svg": {
    fontSize: 18,
  },
}));

const AvatarCropDialog = ({ open, image, onClose, onConfirm, loading }: AvatarCropDialogProps) => {
  const tChangAvatar = useTranslations("PersonalSetting.scaleAvatar");
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);

  const onCropComplete = (croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };

  const handleConfirm = () => {
    if (croppedAreaPixels) {
      onConfirm(croppedAreaPixels);
    }
  };
  return (
    <NxModal
      open={open}
      title={tChangAvatar("title")}
      centerTitle={true}
      onClose={onClose}
      onConfirm={handleConfirm}
      childrenAction={
        <StyledModalActionBox>
          <NxButton onClick={onClose} variant="outlined" fullWidth nxColor="#141718" disabled={loading}>
            {tChangAvatar("cancel")}
          </NxButton>
          <NxButton
            onClick={handleConfirm}
            variant="primary"
            fullWidth
            nxColor="#FFFFFF"
            nxBackgroundColor="#BB2649"
            loading={loading} 
            disabled={loading}
          >
            {tChangAvatar("apply")}
          </NxButton>
        </StyledModalActionBox>
      }
    >
      <StyledTitleModal>{tChangAvatar("description")}</StyledTitleModal>
      <Box sx={{ position: "relative", height: 400, mb: 2 }}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={1}
          cropShape="round"
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </Box>
      <Box sx={{ px: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <ZoomButton onClick={() => setZoom(Math.max(1, zoom - 0.1))}>
            <RemoveIcon />
          </ZoomButton>
          <StyledSlider value={zoom} min={1} max={3} step={0.1} onChange={(e, value) => setZoom(value as number)} />
          <ZoomButton onClick={() => setZoom(Math.min(3, zoom + 0.1))}>
            <AddIcon />
          </ZoomButton>
        </Box>
      </Box>
    </NxModal>
  );
};

export default AvatarCropDialog;
