"use client";

import NxButton from "@/components/common/NxButton";
import NxEditor from "@/components/common/NxEditor";
import UploadImages from "@/components/common/UploadImages";
import { ReferenceFile } from "@/data-access/generated/controller-types";
import { useGetAwardByPkQuery } from "@/features/award/hooks/model";
import PostPreview, { PostPreviewActions } from "@/features/post/components/PostPreview";
import { useCreatePostMutation } from "@/features/post/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { RootState } from "@/store/store";
import { ROUTER_HOME } from "@/types/models/path";
import { COLOR_BLACK, COLOR_ICON_LAYOUT, COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { alpha, Box, Button, Container, Paper, styled, Theme, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const MainContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/Ribbon.svg"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  width: "100%",
  height: "100vh",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  [theme.breakpoints.down("sm")]: {
    minHeight: "100vh",
    ".ql-toolbar.ql-snow": {
      border: "none !important",
    },
  },
}));

const StyledContainer = styled(Container)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  zIndex: 1,
  maxWidth: "800px !important",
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

const SkipButton = styled(NxButton)(({ theme }: { theme: Theme }) => ({
  position: "absolute",
  top: 24,
  right: 24,
  zIndex: 10,
  width: 120,
  height: 48,
  borderRadius: "24px",
  fontSize: "20px",
  backgroundColor: COLOR_WHITE,
  color: COLOR_ICON_LAYOUT,
  backdropFilter: "blur(10px)",
  border: `1px solid #E0E2E5`,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: alpha("#000000", 0.6),
    color: "white",
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("sm")]: {
    top: 16,
    right: 16,
    width: 90,
    height: 40,
  },
}));

const GlassCard = styled(Paper)(({ theme }: { theme: Theme }) => ({
  maxWidth: "468px",
  margin: "0 auto",
  backgroundColor: "#FFFFFF",
  backdropFilter: "blur(3px)",
  border: `1px solid #E0E2E5`,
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

const TrophyContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  marginBottom: theme.spacing(6),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 250,
  height: 250,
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
    width: 172,
    height: 172,
  },
  [theme.breakpoints.down("sm")]: {
    width: 132,
    height: 132,
    "&::before": {
      inset: 8,
    },
  },
}));

// const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
//   position: "relative",
//   zIndex: 1,
//   width: 220,
//   height: 220,
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   [theme.breakpoints.down("md")]: {
//     width: 180,
//     height: 180,
//   },
//   [theme.breakpoints.down("sm")]: {
//     width: 160,
//     height: 160,
//   },
// }));
const TrophyImageBox = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  zIndex: 1,
  width: 250,
  height: 279,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  [theme.breakpoints.down("md")]: {
    width: 180,
    height: 180,
  },
  [theme.breakpoints.down("sm")]: {
    width: "160px !important",
    height: "160px !important",
  },
}));
const ImageCup = styled(Image)(({ theme }: { theme: Theme }) => ({
  width: "auto",
  height: "60%",
  maxWidth: "60%",
  maxHeight: "60%",
  objectFit: "contain",
  filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
  [theme.breakpoints.down("md")]: {
    height: "60%",
    maxWidth: "60%",
    maxHeight: "60%",
  },
  [theme.breakpoints.down("sm")]: {
    height: "50%",
    maxWidth: "50%",
    maxHeight: "50%",
  },
}));

export default function CongratulationsPage() {
  const t = useTranslations("common");
  const { id } = useParams();
  const editorRef = useRef<any>(null);
  const [content, setContent] = useState("");
  const [isPreview, setIsPreview] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const claimedAward = useSelector((state: RootState) => state.award.claimedAward);
  const router = useRouter();
  const [editorContent, setEditorContent] = useState<string>("<p>Chào mừng bạn!</p>");
  const [images, setImages] = useState<(File | string)[]>([]);

  const [createPostMutation] = useCreatePostMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();

  const handleContentChange = (content: string) => {
    setEditorContent(content);
  };

  const { data: claimAwardData } = useGetAwardByPkQuery({
    variables: {
      id,
    },
    fetchPolicy: "cache-and-network",
  });

  const initialValue = `I feel incredibly honored and grateful to receive this award.
  This achievement is not only a recognition of my efforts but also the support and
  encouragement from everyone around me. This moment will always be a special milestone in my journey.`;

  const handlePreview = () => {
    setIsPreview(true);

    if (editorRef.current) {
      alert(editorRef.current.getContent());
    }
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
    <>
      {isPreview ? (
        <Box
          sx={{
            width: "1300px",
            marginLeft: "auto",
            marginRight: "auto",
            "@media (max-width:390px)": {
              width: "100%",
            },
            "@media (max-width:600px)": {
              width: "100%",
            },
          }}
        >
          <PostPreview
            description={editorContent}
            thumbnail={images && images[0] ? window.URL.createObjectURL(images[0] as File) : ""}
            imgAward={claimedAward?.awards_by_pk?.imageUrl || ""}
            awardName={claimedAward?.awards_by_pk?.name || ""}
            images={images.map((it) => window.URL.createObjectURL(it as File))}
          />
          <PostPreviewActions>
            <Button
              loading={loading}
              disabled={loading}
              variant="outlined"
              sx={{
                borderRadius: "50px",
                textTransform: "none",
                "@media (max-width:390px)": {
                  px: 9.2,
                },
                "@media (max-width:600px)": {
                  px: 9.2,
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
                  px: 9.2,
                  marginRight: "6px",
                },
                "@media (max-width:600px)": {
                  px: 9.2,
                  marginRight: "6px",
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
        </Box>
      ) : (
        <MainContainer>
          <SkipButton
            variant="outlined"
            sx={{
              position: "absolute",
              top: 24,
              right: 24,
            }}
            onClick={() => {
              router.push(`/`);
            }}
          >
            Skip
          </SkipButton>
          <StyledContainer>
            <Container
              maxWidth="md"
              sx={{
                textAlign: "center",
                px: 1,
                pt: 12,
                pb: 10,
                "@media (max-width:390px)": {
                  pt: 8,
                  pb: 4,
                },
                "@media (max-width:600px)": {
                  pt: 8,
                  pb: 4,
                },
              }}
            >
              {/* Trophy */}
              <TrophyContainer>
                <GoldenRing elevation={0}>
                  <TrophyImageBox>
                    {claimedAward?.awards_by_pk?.imageUrl ? (
                      <ImageCup
                        src={claimedAward?.awards_by_pk?.imageUrl ?? "/images/bg_removal.svg"}
                        alt="Trophy"
                        width={200}
                        height={200}
                        priority
                      />
                    ) : (
                      // <TrophyIcon
                      //   sx={{
                      //     fontSize: { xs: 100, sm: 120, md: 140 },
                      //     color: "#ffd700",
                      //     filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      //   }}
                      // />
                      <ImageCup
                        src={claimedAward?.awards_by_pk?.imageUrl ?? "/images/bg_removal.svg"}
                        alt="Trophy"
                        width={200}
                        height={200}
                        style={{
                          objectFit: "contain",
                          filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                        }}
                        priority
                      />
                    )}
                  </TrophyImageBox>
                </GoldenRing>
              </TrophyContainer>

              {/* Title */}
              <Typography sx={{ fontSize: "32px", fontWeight: "600", lineHeight: "40px" }} gutterBottom>
                Congratulations
              </Typography>
              <Typography
                sx={{ fontSize: "14px", fontWeight: "400", lineHeight: "24px", color: COLOR_BLACK }}
                gutterBottom
              >
                Let’s share this amazing moment!
              </Typography>

              {!claimAwardData?.awards_by_pk?.receivers?.length && (
                <GlassCard elevation={0}>
                  <NxEditor initialContent={editorContent} onChange={handleContentChange} isCustomerBg={true} />
                  <Box sx={{ padding: "10px 14px" }}>
                    <UploadImages
                      values={images}
                      onChange={(values: (File | string)[]) => {
                        setImages(values);
                      }}
                    />
                  </Box>

                  {/* Actions */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 2,
                      mt: 4,
                      mb: 1,
                      padding: "10px 14px",
                    }}
                  >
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
                  </Box>
                </GlassCard>
              )}
            </Container>
          </StyledContainer>
        </MainContainer>
      )}
    </>
  );
}
