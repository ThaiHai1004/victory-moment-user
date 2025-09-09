"use client";

import { GetAwardDetailQuery, ReferenceFile } from "@/data-access/generated/controller-types";
import { useClaimAward } from "@/features/award/hooks/useClaimAward";
import Banner from "@/features/post/components/Banner";
import PostItem, { IDataPost } from "@/features/post/components/PostItem";
import PostPreview from "@/features/post/components/PostPreview";
import { useCreatePostMutation } from "@/features/post/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { ClaimStatus } from "@/types/models/claim";
import { ROUTER_HOME, ROUTER_MY_CORNER } from "@/types/models/path";
import { COLOR_PRIMARY } from "@/utils/theme";
import { Close as CloseIcon, EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { alpha, Box, Button, Container, IconButton, Paper, styled, Theme, Tooltip, Typography } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "react-toastify";
import UploadImages from "../common/UploadImages";

const NxEditor = dynamic(() => import("../common/NxEditor"), {
  ssr: false,
});

// Define interface for rewardData prop
interface RewardData {
  id?: string;
  year: string;
  title: string;
  status: string;
  cupImage: string;
  backgroundImage: string;
}

// Define props interface for AwardDetail
interface AwardDetailProps {
  rewardData?: RewardData;
  id?: string;
}

// Styled Components
const MainContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/corner-bg.svg"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(4.5),
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(2),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1),
    minHeight: "100vh",
    ".ql-toolbar.ql-snow": {
      border: "none !important",
    },
  },
}));

const StyledContainer = styled(Container)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  zIndex: 1,
  maxWidth: "45% !important",
  [theme.breakpoints.down("lg")]: {
    maxWidth: "600px !important",
  },
  [theme.breakpoints.down("md")]: {
    maxWidth: "500px !important",
  },
  [theme.breakpoints.down("sm")]: {
    maxWidth: "100% !important",
    padding: 0,
  },
}));

const GlassCard = styled(Paper)(({ theme }: { theme: Theme }) => ({
  backgroundColor: "rgba(255, 255, 255, 0.6)",
  backdropFilter: "blur(3px)",
  border: `1px solid #FFFFFF`,
  borderRadius: "32px",
  overflow: "hidden",
  position: "relative",
  boxShadow: `0px 2px 8px 0px #0000000A`,
  [theme.breakpoints.down("md")]: {
    borderRadius: "24px",
  },
  [theme.breakpoints.down("sm")]: {
    borderRadius: "16px",
    margin: theme.spacing(1),
    marginBottom: "24px !important",
  },
}));

const CloseButton = styled(IconButton)(({ theme }: { theme: Theme }) => ({
  position: "absolute",
  top: 24,
  right: 24,
  zIndex: 10,
  width: 48,
  height: 48,
  backgroundColor: alpha("#000000", 0.4),
  backdropFilter: "blur(10px)",
  color: "rgba(255, 255, 255, 0.7)",
  border: `1px solid ${alpha("#ffffff", 0.1)}`,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: alpha("#000000", 0.6),
    color: "white",
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("sm")]: {
    top: 16,
    right: 16,
    width: 40,
    height: 40,
  },
}));

const ContentBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(5),
  paddingBottom: "24px",
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
  },
}));

const TrophyContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 320,
  height: 320,
  borderRadius: "50%",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundImage: `url('/images/badge.png')`,
  backgroundColor: "transparent",
  // background: "linear-gradient(135deg, #ffd700 0%, #ffb700 30%, #ffa000 70%, #ff8f00 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  // boxShadow: `
  //   0 0 60px rgba(255, 215, 0, 0.4),
  //   0 0 120px rgba(255, 215, 0, 0.2),
  //   inset 0 4px 20px rgba(255, 255, 255, 0.3),
  //   inset 0 -4px 20px rgba(0, 0, 0, 0.2)
  // `,
  // "&::before": {
  //   content: '""',
  //   position: "absolute",
  //   inset: 12,
  //   borderRadius: "50%",
  //   background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)",
  //   boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.5)",
  // },
  [theme.breakpoints.down("md")]: {
    width: 280,
    height: 280,
  },
  [theme.breakpoints.down("sm")]: {
    width: 240,
    height: 240,
    "&::before": {
      inset: 8,
    },
  },
}));

const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "relative",
  zIndex: 1,
  width: 220,
  height: 220,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    width: 180,
    height: 180,
  },
  [theme.breakpoints.down("sm")]: {
    width: 160,
    height: 160,
  },
}));

const ImageCup = styled(Image)(({ theme }) => ({
  [theme.breakpoints.down("sm")]: {
    height: 150,
    width: 150,
  },
}));

const YearText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#bb2649",
  backgroundColor: "#F8E9ED",
  width: "fit-content",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto",
  fontWeight: "bold",
  padding: "8px 28px",
  borderRadius: "24px",
  fontSize: "14px",
  marginBottom: theme.spacing(1),
  textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: "bold",
  marginBottom: theme.spacing(3),
  lineHeight: "24px",
  fontSize: "20px",
  [theme.breakpoints.down("md")]: {
    fontSize: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "1.5rem",
    marginBottom: theme.spacing(2),
  },
}));

const StatusBox = styled("div")(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: theme.spacing(5),
  gap: 8,
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

export const PostPreviewActions = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: 20,
  padding: "10px 14px",
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    justifyContent: "space-between",
    gap: 2,
    padding: "10px 14px",
  },
}));

const StatusText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: 600,
  fontSize: "14px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

const NutOne = styled("img")(({ theme }: { theme: Theme }) => ({
  width: 15,
  height: 65,
  zIndex: 9,
  position: "absolute",
  top: "-16px",
  left: "35px",
  [theme.breakpoints.down("sm")]: {
    width: 10,
    height: 45,
    top: "-35px",
    left: "35px",
  },
  "@media (max-width:390px)": {},
}));

const NutTwo = styled("img")(({ theme }: { theme: Theme }) => ({
  width: 15,
  height: 65,
  zIndex: 9,
  position: "absolute",
  top: "-16px",
  right: "35px",
  [theme.breakpoints.down("sm")]: {
    width: 10,
    height: 45,
    top: "-35px",
    right: "35px",
  },
  "@media (max-width:390px)": {},
}));

export default function CornerDetail({ id = "" }: AwardDetailProps) {
  const t = useTranslations("common");
  const currentLocale = useLocale();
  const router = useRouter();
  const [imageError, setImageError] = useState<boolean>(false);
  const [editorContent, setEditorContent] = useState<string>("<p></p>");
  const [images, setImages] = useState<(File | string)[]>([]);
  const [isPreview, setIsPreview] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const [createPostMutation] = useCreatePostMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();

  const onComplete = (result: GetAwardDetailQuery) => {
    console.log("onComplete", result);
  };
  const { data: claimAwardData } = useClaimAward({
    awardId: id,
    onComplete,
  });

  const getClaimStatus = useMemo(() => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi
      ? claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name.vi
      : claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name.en;
  }, [claimAwardData?.awards_by_pk]);

  const dataPost = useMemo<IDataPost[]>(() => {
    return (claimAwardData?.awards_by_pk?.posts || []).map(
      (it) =>
        ({
          id: it.id,
          name: it.user?.displayName || `${it.user?.firstName ?? "-"} ${it.user?.lastName ?? "-"}`,
          avatarUrl: it.user?.avatarUrl || "",
          description: it.caption || "",
          thumbnail: it.media && it.media.length && it.media[0] && it.media[0].url ? it.media[0].url : "",
          updatedAt: it.updatedAt || "",
          award: it.award,
        } as IDataPost),
    );
  }, [claimAwardData?.awards_by_pk?.posts]);

  const handleContentChange = (content: string) => {
    setEditorContent(content);
  };

  const handlePreview = () => {
    setIsPreview(true);
  };

  const handleEdit = () => {
    setIsPreview(false);
  };

  const handlePost = async () => {
    setLoading(true);
    const tempFileImages = images.filter((item) => typeof item !== "string");
    let uploadedImageUrls: string[] = [];
    let uploadedImage: ReferenceFile[] = [];
    if (tempFileImages.length !== 0) {
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          data: { objects: tempFileImages.map((file) => `award/${file.name}`) },
        },
      });

      if (results.generateSignedUrl?.urls?.length) {
        const uploadPromises = results.generateSignedUrl.urls.map(async (urlObj, index) => {
          const download_url = urlObj?.download;
          const selectedImage = tempFileImages[index];

          return uploadFiles(download_url!, [selectedImage as File])
            .then((result) => {
              return result[0];
            })
            .catch((err) => {
              toast.error(catchError(err));

              return;
            });
        });
        uploadedImageUrls = (await Promise.all(uploadPromises)).filter(Boolean) as string[];
        uploadedImage = uploadedImageUrls.map((url, index) => ({
          url: url,
          name: tempFileImages[index]?.name || `file_${index}`,
          mimeType: tempFileImages[index]?.type || "image/png",
          size: tempFileImages[index]?.size || 0,
        }));
      }
    }

    await withMutation(createPostMutation)({
      variables: {
        form: {
          awardId: id as string,
          caption: editorContent,
          privacyId: "private",
          media: uploadedImage,
        },
      },
    })
      .then(async (result) => {
        toast.success(result.createPost.message);
        setLoading(false);
        router.push(ROUTER_HOME);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
  };

  return (
    <MainContainer>
      <StyledContainer>
        <GlassCard elevation={0}>
          <CloseButton
            onClick={() => {
              router.push(ROUTER_MY_CORNER);
            }}
          >
            <CloseIcon />
          </CloseButton>

          <ContentBox>
            <TrophyContainer>
              <GoldenRing elevation={0}>
                <TrophyImageBox>
                  {claimAwardData?.awards_by_pk?.imageUrl && !imageError ? (
                    <ImageCup
                      src={claimAwardData?.awards_by_pk?.imageUrl ?? "/images/cup.png"}
                      alt="Trophy"
                      width={170}
                      height={170}
                      style={{
                        objectFit: "contain",
                        filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      }}
                      onError={() => setImageError(true)}
                      priority
                    />
                  ) : (
                    <TrophyIcon
                      sx={{
                        fontSize: { xs: 100, sm: 120, md: 140 },
                        color: "#ffd700",
                        filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      }}
                    />
                  )}
                </TrophyImageBox>
              </GoldenRing>
            </TrophyContainer>

            <YearText variant="h6">{"2025"}</YearText>

            <TitleText variant="h3">{claimAwardData?.awards_by_pk?.name}</TitleText>

            <StatusBox>
              <img
                src={`${
                  Boolean(claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.avatarUrl)
                    ? claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.avatarUrl
                    : "/images/avatar-default.png"
                }`}
                width={32}
                height={32}
                style={{ borderRadius: "50%" }}
                alt="avatar-default"
              />
              <StatusText>{claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.displayName}</StatusText>
              <Tooltip title={getClaimStatus} placement="top">
                {claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Claimed ? (
                  <img src="/icons/claimed.svg" width={20} height={20} className="avatar-img" alt="icon-verify" />
                ) : (
                  <img src="/icons/unclaimed.svg" width={20} height={20} className="avatar-img" alt="icon-un-verify" />
                )}
              </Tooltip>
            </StatusBox>
          </ContentBox>
        </GlassCard>

        <Box sx={{ position: "relative" }}>
          <NutOne src="/images/nut.svg" alt="nut1" />
          <NutTwo src="/images/nut.svg" alt="nut2" />
        </Box>

        <GlassCard elevation={0} sx={{ mt: 4, backgroundColor: "rgba(255, 255, 255, 0.8)" }}>
          {isPreview ? (
            <Box sx={{ padding: "10px 14px" }}>
              <PostPreview
                fullWidth={true}
                description={editorContent}
                thumbnail={images && images[0] ? window.URL.createObjectURL(images[0] as File) : ""}
                imgAward={claimAwardData?.awards_by_pk?.imageUrl || ""}
                awardName={claimAwardData?.awards_by_pk?.name || ""}
              />
            </Box>
          ) : Boolean(dataPost?.length) ? (
            <Box sx={{ padding: "10px 14px" }}>
              {dataPost.map((post) => (
                <Box key={post.id}>
                  <Banner imgAward={post?.award?.imageUrl || ""} awardName={post?.award?.name || ""} />
                  <PostItem data={post} isHtml />
                </Box>
              ))}
            </Box>
          ) : (
            <Box>
              <NxEditor initialContent={editorContent} onChange={handleContentChange} isCustomerBg={true} />
              <Box sx={{ padding: "10px 14px" }}>
                <UploadImages
                  values={images}
                  onChange={(values: (File | string)[]) => {
                    setImages(values);
                  }}
                />
              </Box>
            </Box>
          )}
          {isPreview ? (
            <PostPreviewActions>
              <Button
                loading={loading}
                disabled={loading}
                variant="outlined"
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  "@media (max-width:390px)": {
                    px: 8,
                  },
                  "@media (max-width:600px)": {
                    px: 8.7,
                  },
                  px: 10.5,
                  fontWeight: 600,
                }}
                onClick={handleEdit}
              >
                {t("edit")}
              </Button>
              <Button
                loading={loading}
                disabled={loading}
                variant="contained"
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  "@media (max-width:390px)": {
                    px: 8,
                  },
                  "@media (max-width:600px)": {
                    px: 8.7,
                  },
                  px: 10.5,
                  fontWeight: 600,
                  backgroundColor: COLOR_PRIMARY,
                }}
                onClick={handlePost}
              >
                {t("post")}
              </Button>
            </PostPreviewActions>
          ) : (
            <PostPreviewActions>
              <Button
                variant="outlined"
                startIcon={<Image src="/images/AI_Chatbot.svg" alt="AI Chatbot" width={20} height={20} />}
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  "@media (max-width:390px)": {
                    paddingLeft: "24px !important",
                    paddingRight: "24px !important",
                  },
                  "@media (max-width:600px)": {
                    px: 5,
                  },
                  px: 10.5,
                  fontWeight: 500,
                }}
              >
                Rewrite with AI
              </Button>
              <Button
                variant="contained"
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  "@media (max-width:390px)": {
                    px: 1,
                  },
                  "@media (max-width:600px)": {
                    px: 5,
                  },
                  px: 10.5,
                  fontWeight: 600,
                  backgroundColor: COLOR_PRIMARY,
                }}
                onClick={handlePreview}
              >
                {t("preview")}
              </Button>
            </PostPreviewActions>
          )}
        </GlassCard>
      </StyledContainer>
    </MainContainer>
  );
}
