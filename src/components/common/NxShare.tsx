import { capitalizeWords, textSliceLimit } from "@/utils/formatter";
import { Box, styled, Typography, useTheme } from "@mui/material";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { toast } from "react-toastify";
import CopyLinkIcon from "../icon/CopyLinkIcon";
import FacebookIcon from "../icon/FacebookIcon";
import LinkedInIcon from "../icon/LinkedInIcon";
import NxModal from "./NxModal";

const StyledTitleText = styled(Typography)(({ theme }) => ({
  fontWeight: 500,
  fontSize: "14px",
  lineHeight: "20px",
  letterSpacing: 0,
  fontStyle: "normal",
}));

const StyledSubtitleText = styled(Typography)(({ theme }) => ({
  fontWeight: 400,
  fontSize: "12px",
  lineHeight: "16px",
  letterSpacing: 0,
  fontStyle: "normal",
  color: "#141718",
}));

const StyledInfoPostBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  border: "1px solid #E0E2E5",
  borderRadius: "16px",
  padding: "8px",
  gap: "12px",
}));

const StyledShareName = styled(Typography)(({ theme }) => ({
  lineHeight: "24px",
  color: "#1B2A33",
}));

const StyledShareBox = styled(Box)(({ theme }) => ({
  width: "67px",
  height: "80px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  cursor: "pointer",
  gap: 1,
}));

export interface ShareBaseProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  url: string;
  thumbnail: string;
}

export default function NxShare({ open, onClose, title, url, thumbnail }: ShareBaseProps) {
  const translate = useTranslations("common.share");
  const theme = useTheme();
  // const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { data: session } = useSession();

  // const handleFacebookShare = () => {
  //   // window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank");
  //   const params = new URLSearchParams({
  //     app_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID!,
  //     display: "popup",
  //     href: url,
  //   });

  //   const shareUrl = `https://www.facebook.com/dialog/share?${params.toString()}`;
  //   window.open(shareUrl, "fbShareDialog", "width=600,height=400,scrollbars=yes,resizable=yes");
  // };

  const handleFacebookShare = () => {
    const isIOSDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const isAndroidDevice = /Android/i.test(navigator.userAgent);
    const isMobileDevice = isIOSDevice || isAndroidDevice;

    // Đảm bảo URL là absolute URL
    const absoluteUrl = url.startsWith("http") ? url : `${window.location.origin}${url}`;

    if (isMobileDevice) {
      // Mobile: Thử mở Facebook app trước
      const fbAppUrl = isIOSDevice
        ? `fb://facewebmodal/f?href=${encodeURIComponent(
            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(absoluteUrl)}`,
          )}`
        : `fb://share?link=${encodeURIComponent(absoluteUrl)}`;

      // Thử mở app
      window.location.href = fbAppUrl;

      // Fallback: nếu không có app, dùng web dialog
      setTimeout(() => {
        const params = new URLSearchParams({
          app_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID!,
          display: "touch",
          href: absoluteUrl,
          redirect_uri: window.location.href,
        });
        window.location.href = `https://www.facebook.com/dialog/share?${params.toString()}`;
      }, 500);
    } else {
      // Desktop
      const params = new URLSearchParams({
        app_id: process.env.NEXT_PUBLIC_FACEBOOK_CLIENT_ID!,
        display: "popup",
        href: absoluteUrl,
        redirect_uri: window.location.href,
      });

      const shareUrl = `https://www.facebook.com/dialog/share?${params.toString()}`;
      window.open(shareUrl, "fbShareDialog", "width=600,height=400");
    }
  };
  const handleLinkedInShare = async () => {
    // window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
    // const res = await fetch("/api/linkedin/share", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     sub: session?.sub,
    //     access_token: session?.accessTokenProvider,
    //     text: "Custom post 🚀",
    //     url: "https://mywebsite.com/article",
    //     title: "Amazing Blog Post",
    //   }),
    // });

    // const data = await res.json();
    // console.log("LinkedIn post result:", data);

    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer,width=600,height=600");
  };

  const copyUrl = () => {
    window.navigator["clipboard"].writeText(url);
    toast.success(translate("copy_clipboard_success"));
  };

  const redirectLink = () => {
    window.open(url, "_blank");
  };

  return (
    <NxModal
      open={open}
      onClose={onClose}
      title={translate("title")}
      maxWidth="xs"
      centerTitle={true}
      childrenAction={<></>}
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "16px",
        },
      }}
    >
      {title && (
        <StyledInfoPostBox sx={{ mb: 3, cursor: "pointer" }} onClick={redirectLink}>
          <Image
            src={thumbnail || "/images/post-default.png"}
            alt="Post thumbnail"
            loading="lazy"
            width={56}
            height={56}
            style={{ borderRadius: "8px" }}
          />
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <StyledTitleText variant="body1">{capitalizeWords(textSliceLimit(title, 45, false))}</StyledTitleText>
            <StyledSubtitleText variant="body2">Victorymoments</StyledSubtitleText>
          </Box>
        </StyledInfoPostBox>
      )}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-around",
          paddingBottom: 1,
        }}
      >
        <StyledShareBox onClick={copyUrl}>
          <CopyLinkIcon width={48} height={48} />
          <StyledShareName variant="body2">{translate("copy_link")}</StyledShareName>
        </StyledShareBox>
        <StyledShareBox>
          <FacebookIcon width={48} height={48} onClick={handleFacebookShare} />
          <StyledShareName variant="body2">{translate("share_facebook")}</StyledShareName>
        </StyledShareBox>
        <StyledShareBox>
          <LinkedInIcon width={48} height={48} onClick={handleLinkedInShare} />
          <StyledShareName variant="body2">{translate("share_linkedin")}</StyledShareName>
        </StyledShareBox>
      </Box>
    </NxModal>
  );
}
