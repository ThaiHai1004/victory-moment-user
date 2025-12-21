"use client";
import NxModal from "@/components/common/NxModal";
import { GetAwardDetailQuery } from "@/data-access/generated/controller-types";
import PostPreview from "@/features/post/components/PostPreview";
import theme, { COLOR_BLACK, COLOR_BORDER, COLOR_PRIMARY } from "@/utils/theme";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface PreviewAwardDialogProps {
  open: boolean;
  onClose: () => void;
  onEdit: () => void;
  onPost: () => void;
  loading?: boolean;
  editorContent: string;
  images: string[];
  claimedAward: GetAwardDetailQuery | null | undefined;
  disabled?: boolean;
  tagList?: { id: string; name: string }[];
}

export default function PreviewAwardDialog({
  open,
  onClose,
  onEdit,
  onPost,
  loading = false,
  editorContent,
  images,
  claimedAward,
  disabled,
  tagList,
}: PreviewAwardDialogProps) {
  const t = useTranslations("common");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const hasImages = images && images.length > 0;

  if (isMobile) {
    return (
      <Dialog
        open={open}
        onClose={(event, reason) => {
          if (reason === "backdropClick") {
            return;
          }
        }}
        fullScreen
        slotProps={{
          transition: {
            timeout: 500, // 2 giây
          },
        }}
        sx={{
          "& .MuiDialog-container": {
            alignItems: "flex-end !important",
          },
          // "& .MuiDialog-paper": {
          //   backgroundColor: "#fff",
          //   display: "flex",
          //   flexDirection: "column",
          //   height: "80vh",
          //   pb: 10,
          // },
          "& .MuiDialog-paper": {
            backgroundColor: "#fff",
            display: "flex",
            flexDirection: "column",
            height: "80vh",
            maxHeight: "80vh",
            width: "100vw",
            maxWidth: "100vw",
            margin: "0",
            borderBottomLeftRadius: "0px !important",
            borderBottomRightRadius: "0px !important",
            borderTopLeftRadius: "16px !important",
            borderTopRightRadius: "16px !important",
            position: "fixed",
            bottom: "0",
            left: "0",
            right: "0",
            transition: "transform 0.5s ease-out !important",
            transform: open ? "translateY(0)" : "translateY(100%)",
          },
          // Thêm animation cho backdrop
          "& .MuiBackdrop-root": {
            transition: "opacity 0.5s ease-out !important",
          },
          // mt: hasImages ? "70px" : "350px",
        }}
      >
        {/* Header với nút close và title */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            borderBottom: "1px solid #F4F5F6",
          }}
        >
          <IconButton onClick={onClose} sx={{ p: 1 }}>
            <CloseIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              fontSize: 18,
              lineHeight: "24px",
              color: COLOR_BLACK,
            }}
          >
            {t("preview")}
          </Typography>
          <Box sx={{ width: 40 }} />
        </Box>

        {/* Content */}
        <DialogContent
          sx={{
            flex: 1,
            p: 0,
            overflow: "auto",
            backgroundColor: "#fff",
          }}
        >
          <PostPreview
            isNotTitle={true}
            isPreview={true}
            description={editorContent}
            thumbnail={
              images && images[0]
                ? typeof images[0] === "string"
                  ? images[0]
                  : window.URL.createObjectURL(images[0] as File)
                : ""
            }
            imgAward={claimedAward?.awards_by_pk?.imageUrl || ""}
            awardName={claimedAward?.awards_by_pk?.name || ""}
            images={images.map((it) => (typeof it === "string" ? it : window.URL.createObjectURL(it)))}
            tagList={tagList}
          />
        </DialogContent>

        {/* Actions */}
        <DialogActions
          sx={{
            p: 2,
            gap: 1.5,
            borderTop: "1px solid #F4F5F6",
            backgroundColor: "#fff",
          }}
        >
          <Button
            variant="outlined"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "4px",
              fontSize: "16px",
              lineHeight: "24px",
              fontWeight: 600,
              borderColor: COLOR_BORDER,
              color: COLOR_BLACK,
              "&:hover": {
                borderColor: COLOR_BLACK,
              },
              transition: "all 0.3s ease",
              flex: 1,
            }}
            onClick={onEdit}
          >
            {t("edit")}
          </Button>
          <Button
            loading={loading}
            disabled={loading || disabled}
            variant="contained"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "4px",
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "24px",
              backgroundColor: COLOR_PRIMARY,
              flex: 1,
            }}
            onClick={onPost}
          >
            {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : t("post")}
          </Button>
        </DialogActions>
      </Dialog>
    );
  }

  // Desktop version
  return (
    <NxModal
      open={open}
      onClose={onClose}
      loading={isLoading}
      confirmText="Confirm"
      cancelText="Skip"
      titleSx={{ fontWeight: "600", fontSize: 20, lineHeight: "28px", textAlign: "center" }}
      sx={{
        "& .MuiPaper-root": { maxWidth: "460px !important" },
        "& .MuiDialogContent-root": { padding: "0px 24px !important" },
      }}
      childrenAction={
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            loading={loading}
            disabled={loading}
            variant="outlined"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "12px",
              fontSize: "16px",
              lineHeight: "24px",
              fontWeight: 600,
              borderColor: COLOR_BORDER,
              color: COLOR_BLACK,
              "&:hover": {
                borderColor: COLOR_BLACK,
              },
              transition: "all 0.3s ease",
              flex: 1,
            }}
            onClick={onEdit}
          >
            {t("edit")}
          </Button>
          <Button
            loading={loading}
            disabled={loading || disabled}
            variant="contained"
            sx={{
              borderRadius: "50px",
              textTransform: "none",
              px: 4,
              py: "12px",
              fontWeight: 600,
              fontSize: "16px",
              lineHeight: "24px",
              backgroundColor: COLOR_PRIMARY,
              flex: 1,
            }}
            onClick={onPost}
          >
            {isLoading ? <CircularProgress size={28} sx={{ color: "white" }} /> : t("post")}
          </Button>
        </DialogActions>
      }
    >
      <Box
        sx={{
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PostPreview
          isPreview={true}
          description={editorContent}
          thumbnail={
            images && images[0]
              ? typeof images[0] === "string"
                ? images[0]
                : window.URL.createObjectURL(images[0] as File)
              : ""
          }
          imgAward={claimedAward?.awards_by_pk?.imageUrl || ""}
          awardName={claimedAward?.awards_by_pk?.name || ""}
          images={images.map((it) => (typeof it === "string" ? it : window.URL.createObjectURL(it)))}
          tagList={tagList}
        />
      </Box>
    </NxModal>
  );
}
