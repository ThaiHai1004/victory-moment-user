"use client";

import Loading from "@/components/common/Loading";
import NxButton from "@/components/common/NxButton";
import NxEditor from "@/components/common/NxEditor";
import UploadImages from "@/components/common/UploadImages";
import { ReferenceFile } from "@/data-access/generated/controller-types";
import PreviewAwardDialog from "@/features/award/components/PreviewAwardDialog";
import WriteAIDialog from "@/features/award/components/WriteAIDialog";
import { useGenerateAIStoryMutation } from "@/features/award/hooks/model";
import { useClaimAward } from "@/features/award/hooks/useClaimAward";
import { TagList } from "@/features/post/components/TagList";
import { TagModal } from "@/features/post/components/TagModal";
import { useCreatePostMutation } from "@/features/post/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { compressMainImage } from "@/hooks/useOptimizedUploadPage";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { RootState } from "@/store/store";
import { ROUTER_HOME } from "@/types/models/path";
import theme, { COLOR_BLACK, COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { isHtmlContentValidRegex } from "@/utils/validate";
import { BProgress } from "@bprogress/core";
import { alpha, Box, Button, Chip, Container, Paper, styled, Theme, Typography, useMediaQuery } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Lightbox, { CloseIcon } from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Congratulation from "./Congratulation";

const MainContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/Ribbon.svg"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center",
  width: "100%",
  // height: "100vh",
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
    padding: theme.spacing(4, 0),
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
  color: "#1B2A33",
  backdropFilter: "blur(10px)",
  border: `1px solid #E0E2E5`,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: alpha("#000000", 0.6),
    color: "white",
    transform: "scale(1.05)",
  },
  [theme.breakpoints.down("sm")]: {
    width: 29,
    height: 20,
    padding: "14px 16px",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: 500,
  },
}));

const GlassCard = styled(Paper)(({ theme }: { theme: Theme }) => ({
  maxWidth: "468px",
  margin: "0 auto",
  backgroundColor: "#FFFFFF",
  backdropFilter: "blur(3px)",
  border: `1px solid #E0E2E5`,
  borderRadius: "16px",
  overflow: "hidden",
  position: "relative",
  // boxShadow: `0px 2px 8px 0px #0000000A`,
  boxShadow: "0px 8px 16px 0px #00000005",
  // [theme.breakpoints.down("md")]: {
  //   borderRadius: "24px",
  // },
  [theme.breakpoints.down("sm")]: {
    borderRadius: "12px",
    margin: "16px 16px",
  },
}));

const TrophyContainer = styled("div")(({ theme }: { theme: Theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  marginBottom: theme.spacing(4),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(1.5),
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 250,
  height: 250,
  borderRadius: "50%",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  // backgroundImage: `url('/images/badge.png')`,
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
    width: 240,
    height: 240,
  },
  [theme.breakpoints.down("sm")]: {
    width: 170,
    height: 170,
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
    width: 230,
    height: 230,
  },
  [theme.breakpoints.down("sm")]: {
    width: 180,
    height: 180,
  },
}));
const ImageCup = styled(Image)(({ theme }: { theme: Theme }) => ({
  width: "auto",
  // height: "50%",
  // maxWidth: "50%",
  // maxHeight: "50%",
  height: "100%",
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain",
  // [theme.breakpoints.down("md")]: {
  //   height: "60%",
  //   maxWidth: "60%",
  //   maxHeight: "60%",
  // },
  // [theme.breakpoints.down("sm")]: {
  //   height: "50%",
  //   maxWidth: "50%",
  //   maxHeight: "50%",
  // },
}));

const CongratulationOverlay = styled(Box)({
  position: "fixed",
  zIndex: 9999,
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const AIButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  background: "linear-gradient(90deg, #C2DBF3 0%, #F5F9FF 106.63%) !important",
  borderRadius: "50px",
  textTransform: "none",
  paddingLeft: "16px",
  paddingRight: "20px",
  fontWeight: 400,
  gap: "6px",
  display: "flex",
  alignItems: "center",
  border: "1px solid #F4F5F6 !important",
  color: COLOR_BLACK,
  fontSize: "14px",
  lineHeight: "24px",
  height: "48px",
  [theme.breakpoints.down("sm")]: {
    height: "32px",
    paddingLeft: "8px",
    paddingRight: "12px",
  },
}));

const PreviewButton = styled(Button)(({ theme }: { theme: Theme }) => ({
  borderRadius: "50px",
  textTransform: "none",
  width: "120px",
  height: "48px",
  paddingLeft: "16px",
  paddingRight: "16px",
  fontWeight: 600,
  backgroundColor: COLOR_PRIMARY,
  fontSize: "14px",
  lineHeight: "20px",
  [theme.breakpoints.down("sm")]: {
    height: "32px",
    padding: "4px 10px",
  },
}));

export default function AwardCongratulation() {
  const t = useTranslations("common");
  const tTagModal = useTranslations("common.tagModal");
  const tAward = useTranslations("AwardCongratulationsPage");
  const { id } = useParams();
  const editorRef = useRef<any>(null);
  const [content, setContent] = useState("");
  const [isPreview, setIsPreview] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const claimedAward = useSelector((state: RootState) => state.award.claimedAward);
  const router = useRouter();
  const [editorContent, setEditorContent] = useState<string>("");
  const [images, setImages] = useState<(File | string)[]>([]);
  const [openImage, setOpenImage] = useState(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [createPostMutation] = useCreatePostMutation();
  const [generateAIStory] = useGenerateAIStoryMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();
  const [isNxDialogOpen, setIsNxDialogOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [hasUsedAI, setHasUsedAI] = useState<boolean>(false);
  const [addTag, setAddTag] = useState<boolean>(false);
  const [tagList, setTagList] = useState<any[]>([]);
  const handleContentChange = (content: string) => {
    setEditorContent(content);
  };

  const [showCongratulation, setShowCongratulation] = useState(true);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const timer = setTimeout(() => setShowCongratulation(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // const { data: claimAwardData } = useGetAwardByPkQuery({
  //   variables: {
  //     id: id as string,
  //   },
  //   fetchPolicy: "cache-and-network",
  // });

  const { data: claimAwardData, loading: loadingAward } = useClaimAward({
    awardId: id as string,
  });

  const isFirstClaim = useMemo(
    () => claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim,
    [claimAwardData?.awards_by_pk],
  );

  useEffect(() => {
    setTagList(
      claimAwardData?.awards_by_pk?.awardTags.map((tag) => {
        return { tagId: tag.tagId, name: tag.name };
      }) || [],
    );
  }, [claimAwardData?.awards_by_pk]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleOpenImage = () => {
    if (!claimAwardData?.awards_by_pk?.imageUrl) return;
    setOpenImage(true);
  };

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
    if (!isHtmlContentValidRegex(editorContent) && images?.length === 0) return;
    setLoading(true);
    const tempFileImages = images.filter((item) => typeof item !== "string");
    let uploadedImageUrls: string[] = [];
    let uploadedImage: ReferenceFile[] = [];
    const allFilesToUpload: string[] = [];
    if (tempFileImages.length !== 0) {
      const fileArray = Array.from(tempFileImages) as File[];
      const processedFiles = await Promise.all(
        fileArray.map(async (file) => {
          const [fullSize] = await Promise.all([compressMainImage(file)]);
          return { fullSize, name: file.name };
        }),
      );
      processedFiles.forEach(({ name }) => {
        allFilesToUpload.push(`award/${name}`);
      });
      const results = await withMutation(generatedSignedUrl)({
        variables: {
          // data: { objects: tempFileImages.map((file) => `award/${file.name}`) },
          data: { objects: allFilesToUpload },
        },
      });

      if (results.generateSignedUrl?.urls?.length) {
        const uploadPromises = results.generateSignedUrl.urls.map(async (urlObj, index) => {
          const download_url = urlObj?.download;
          const selectedImage = processedFiles[index]?.fullSize;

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
          // name: tempFileImages[index]?.name || `file_${index}`,
          // mimeType: tempFileImages[index]?.type || "image/png",
          // size: tempFileImages[index]?.size || 0,
          name: processedFiles[index]?.name || `file_${index}`,
          mimeType: processedFiles[index]?.fullSize.type || "image/png",
          size: processedFiles[index]?.fullSize.size || 0,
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
        BProgress.start();
        router.push(ROUTER_HOME);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
        setLoading(false);
      });
  };
  const handleRewriteWithAI = async (prompt: string, language: string = "en") => {
    try {
      const result = await withMutation(generateAIStory)({
        variables: {
          form: {
            awardId: id as string,
            request: prompt,
            lang: language,
          },
        },
      });
      setEditorContent("");
      setEditorContent(result.generateAIStory?.content || "");
      setAiLoading(false);
      setHasUsedAI(true);
    } catch (err) {
      toast.error(getGraphQLErrorMessage(err as any));
      setAiLoading(false);
    }
  };
  const isFirstWrite = !editorContent.trim() && !hasUsedAI;

  return (
    <>
      {/* {isPreview ? (
        <Box
          sx={{
            maxWidth: "1300px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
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
                // "@media (max-width:390px)": {
                //   px: 9.2,
                // },
                // "@media (max-width:600px)": {
                //   px: 9.2,
                // },
                px: 7,
                py: "14px",
                fontSize: "16px",
                lineHeight: "24px",
                fontWeight: 600,
                borderColor: COLOR_BORDER,
                color: COLOR_BLACK,
                "&:hover": {
                  borderColor: COLOR_BLACK,
                },
                transition: "all 0.3s ease",
                // [theme.breakpoints.up("md")]: {
                //   px: "24px"
                // },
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
                // "@media (max-width:390px)": {
                //   px: 9.2,
                //   marginRight: "6px",
                // },
                // "@media (max-width:600px)": {
                //   px: 9.2,
                //   marginRight: "6px",
                // },
                px: 7,
                py: "14px",
                fontWeight: 600,
                fontSize: "16px",
                lineHeight: "24px",
                backgroundColor: COLOR_PRIMARY,
                // [theme.breakpoints.down("md")]: {
                //   px: "16px"
                // },
              }}
              onClick={handlePost}
            >
              {t("post")}
            </Button>
          </PostPreviewActions>
        </Box>
      ) : ( */}

      <PreviewAwardDialog
        open={isPreview}
        onClose={() => setIsPreview(false)}
        onEdit={handleEdit}
        onPost={handlePost}
        loading={loading}
        editorContent={editorContent}
        images={images.map((img) => (typeof img === "string" ? img : window.URL.createObjectURL(img)))}
        claimedAward={claimAwardData}
        disabled={!isHtmlContentValidRegex(editorContent) && images?.length === 0}
        tagList={tagList}
      />
      <WriteAIDialog open={isNxDialogOpen} onClose={() => setIsNxDialogOpen(false)} onApply={handleRewriteWithAI} />
      <MainContainer>
        {/* <SkipButton
          variant="outlined"
          sx={{
            position: "absolute",
            top: 24,
            right: 24,
          }}
          onClick={() => {
            BProgress.start();
            router.push(`/`);
          }}
        >
          Skip
        </SkipButton> */}
        <NxButton
          variant="outlined"
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            textTransform: "none",
            color: "black",
            padding: "6px 20px",
            lineHeight: "20px",
            height: "32px",
            minHeight: "32px",
            fontSize: "14px",
            zIndex: 10,
            borderColor: "#E0E2E5",
            backgroundColor: COLOR_WHITE,
            [theme.breakpoints.down("sm")]: {
              width: "32px",
              height: "32px",
              minWidth: "32px",
              minHeight: "32px",
              borderRadius: "50%",
              padding: "6px",
            },
          }}
          onClick={() => {
            BProgress.start();
            router.push(ROUTER_HOME);
          }}
        >
          {isMobile ? <CloseIcon color="#777E90" /> : t("close")}
        </NxButton>
        <StyledContainer
          sx={{
            transform: !isFirstClaim ? "translateY(-15vh)" : "none",
            transition: "transform 0.3s ease",

            [theme.breakpoints.down("lg")]: {
              transform: !isFirstClaim ? "translateY(-12vh)" : "none",
            },

            [theme.breakpoints.down("md")]: {
              transform: !isFirstClaim ? "translateY(-10vh)" : "none",
            },

            [theme.breakpoints.down("sm")]: {
              transform: !isFirstClaim ? "translateY(-8vh)" : "none",
            },

            "@media (max-width:390px)": {
              transform: !isFirstClaim ? "translateY(-6vh)" : "none",
            },
          }}
        >
          <Container
            maxWidth="md"
            sx={{
              textAlign: "center",
              px: 1,
              pt: 12,
              pb: 10,
              [theme.breakpoints.down("md")]: {
                pt: isFirstClaim ? 10 : 0,
                pb: 8,
              },

              [theme.breakpoints.down("sm")]: {
                pt: isFirstClaim ? 8 : 0,
                pb: 4,
              },

              "@media (max-width:390px)": {
                pt: isFirstClaim ? 6 : 0,
                pb: 3,
              },
            }}
          >
            {/* Trophy */}
            <TrophyContainer>
              {loadingAward ? (
                <Loading></Loading>
              ) : (
                <GoldenRing elevation={0}>
                  <TrophyImageBox>
                    {claimAwardData?.awards_by_pk?.imageUrl && (
                      <ImageCup
                        src={claimAwardData?.awards_by_pk?.imageUrl ?? "/images/bg_removal.svg"}
                        alt="Trophy"
                        width={200}
                        height={200}
                        priority
                        onClick={handleOpenImage}
                      />
                    )}
                  </TrophyImageBox>
                </GoldenRing>
              )}
            </TrophyContainer>
            {tagList.length ? (
              <Box sx={{ margin: "12px 0px", display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}>
                <TagList tags={tagList || []} firstClaim={isFirstClaim} setAddTag={setAddTag}></TagList>
                {/* <PencilIcon
                  sx={{ cursor: "pointer", marginLeft: "8px" }}
                  onClick={() => {
                    setAddTag(true);
                  }}
                /> */}
              </Box>
            ) : (
              <Chip
                label={tTagModal("add_tag")}
                className="font-primary"
                variant="outlined"
                onClick={() => {
                  setAddTag(true);
                }}
                sx={{
                  cursor: "pointer",
                  borderRadius: "99px",
                  fontSize: "14px",
                  height: "34px",
                  flexShrink: 0,
                  marginBottom: "8px",
                  "&:hover": {
                    color: "#E61D57",
                    backgroundColor: "rgba(230, 29, 87, 0.1) !important",
                    fontWeight: 600,
                    border: "1px solid #E61D57 !important",
                  },
                }}
              />
            )}

            {/* Title */}
            <Typography
              sx={{ fontSize: "32px", fontWeight: "600", lineHeight: "40px", marginBottom: "4px" }}
              gutterBottom
            >
              {tAward("title")}
            </Typography>
            <Typography
              sx={{ fontSize: "14px", fontWeight: "400", lineHeight: "24px", color: COLOR_BLACK }}
              gutterBottom
            >
              {tAward("desc_congratulation")}
            </Typography>

            {isFirstClaim && (
              <GlassCard elevation={0}>
                <div style={{ textAlign: "left" }}>
                  <NxEditor
                    key={`editor-${id}`}
                    initialContent={editorContent}
                    onChange={handleContentChange}
                    isCustomerBg={true}
                    isAward={true}
                  />
                </div>
                <Box
                  sx={{
                    padding: "10px 14px",
                    [theme.breakpoints.down("sm")]: { padding: "4px 14px" },
                  }}
                >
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
                    // mb: 1,
                    // padding: "10px 14px",
                    padding: "16px",
                    borderTop: `1px solid #F4F5F6`,
                    [theme.breakpoints.down("sm")]: {
                      padding: "10px",
                    },
                    paddingBottom: "20px",
                    marginTop: 1,
                  }}
                >
                  <AIButton
                    onClick={() => setIsNxDialogOpen(true)}
                    variant="outlined"
                    startIcon={<Image src="/images/AI_Chatbot.svg" alt="AI Chatbot" width={24} height={22} />}
                  >
                    {isFirstWrite ? t("write_with_AI") : t("rewrite_with_AI")}
                  </AIButton>
                  <PreviewButton variant="contained" onClick={handlePreview}>
                    {t("preview")}
                  </PreviewButton>
                </Box>
              </GlassCard>
            )}
          </Container>

          <Lightbox
            open={openImage}
            close={() => setOpenImage(false)}
            slides={[
              {
                src: claimAwardData?.awards_by_pk?.imageUrl || "",
                alt: "image 1",
                width: 3840,
                height: 2560,
              },
            ]}
          />
        </StyledContainer>
      </MainContainer>
      {showCongratulation && (
        <CongratulationOverlay>
          <Congratulation size={1000} />
        </CongratulationOverlay>
      )}
      {addTag && (
        <TagModal
          label={tagList ? tTagModal("edit_tag") : tTagModal("add_tag")}
          open={addTag}
          onClose={() => setAddTag(false)}
          tags={tagList || []}
          receiversId={claimAwardData?.awards_by_pk?.receivers?.[0]?.id || ""}
          onSave={(value) => {
            setTagList(value);
          }}
        />
      )}
    </>
  );
}
