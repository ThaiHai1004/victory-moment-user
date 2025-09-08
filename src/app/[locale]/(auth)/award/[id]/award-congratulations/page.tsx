"use client";

import NxButton from "@/components/common/NxButton";
import NxEditor from "@/components/common/NxEditor";
import UploadImages from "@/components/common/UploadImages";
import { ReferenceFile } from "@/data-access/generated/controller-types";
import PostPreview, { PostPreviewActions } from "@/features/post/components/PostPreview";
import { useCreatePostMutation } from "@/features/post/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { RootState } from "@/store/store";
import { ROUTER_HOME } from "@/types/models/path";
import { COLOR_PRIMARY } from "@/utils/theme";
import { EmojiEvents as TrophyIcon } from "@mui/icons-material";
import { Box, Button, Container, Paper, styled, Theme, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const TrophyContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  position: "relative",
  display: "flex",
  justifyContent: "center",
  marginBottom: theme.spacing(6),
  [theme.breakpoints.down("sm")]: {
    marginBottom: theme.spacing(4),
  },
}));

const GoldenRing = styled(Paper)(({ theme }: { theme: Theme }) => ({
  width: 320,
  height: 320,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #ffd700 0%, #ffb700 30%, #ffa000 70%, #ff8f00 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  boxShadow: `
    0 0 60px rgba(255, 215, 0, 0.4),
    0 0 120px rgba(255, 215, 0, 0.2),
    inset 0 4px 20px rgba(255, 255, 255, 0.3),
    inset 0 -4px 20px rgba(0, 0, 0, 0.2)
  `,
  "&::before": {
    content: '""',
    position: "absolute",
    inset: 12,
    borderRadius: "50%",
    background: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)",
    boxShadow: "inset 0 0 30px rgba(0, 0, 0, 0.5)",
  },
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

const TrophyImageBox = styled(Box)(({ theme }: { theme: Theme }) => ({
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
        <Box>
          <PostPreview
            description={editorContent}
            thumbnail={images && images[0] ? window.URL.createObjectURL(images[0] as File) : ""}
            imgAward={claimedAward?.awards_by_pk?.imageUrl || ""}
            awardName={claimedAward?.awards_by_pk?.name || ""}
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
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "#f9fafc",
          }}
        >
          <NxButton
            variant="outlined"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              textTransform: "none",
            }}
            onClick={() => {
              router.push(`/`);
            }}
          >
            Skip
          </NxButton>
          <Container maxWidth="sm" sx={{ textAlign: "center" }}>
            {/* Trophy */}
            <TrophyContainer>
              <GoldenRing elevation={0}>
                <TrophyImageBox>
                  {claimedAward?.awards_by_pk?.imageUrl ? (
                    <Image
                      src={claimedAward?.awards_by_pk?.imageUrl ?? "/images/cup.png"}
                      alt="Trophy"
                      width={200}
                      height={200}
                      style={{
                        objectFit: "contain",
                        filter: "drop-shadow(0 15px 30px rgba(255, 215, 0, 0.4))",
                      }}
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

            {/* Title */}
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Congratulations
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
              Let’s share this amazing moment!
            </Typography>

            <NxEditor initialContent={editorContent} onChange={handleContentChange} />
            <UploadImages
              values={images}
              onChange={(values: (File | string)[]) => {
                setImages(values);
              }}
            />

            {/* Actions */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                mt: 4,
              }}
            >
              <Button
                variant="outlined"
                // startIcon={<img src="/ai-icon.png" alt="ai" style={{ width: 20, height: 20 }} />}
                startIcon={<Image src="/images/AI_Chatbot.svg" alt="AI Chatbot" width={20} height={20} />}
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  px: 3,
                  fontWeight: 500,
                }}
              >
                Rewrite with AI
              </Button>

              <Button
                variant="contained"
                color="primary"
                sx={{
                  borderRadius: "50px",
                  textTransform: "none",
                  px: 4,
                  fontWeight: 600,
                }}
                onClick={handlePreview}
              >
                Preview
              </Button>
            </Box>
          </Container>
        </Box>
      )}
    </>
  );
}
