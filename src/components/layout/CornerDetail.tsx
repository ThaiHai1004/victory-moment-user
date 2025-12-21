"use client";

import { GetAwardDetailQuery, ReferenceFile, RequestClaimAwardInput } from "@/data-access/generated/controller-types";
import PreviewAwardDialog from "@/features/award/components/PreviewAwardDialog";
import VerifyAwardDialog from "@/features/award/components/VerifyAwardDialog";
import WriteAIDialog from "@/features/award/components/WriteAIDialog";
import { useGenerateAIStoryMutation, useRequestClaimAwardMutation } from "@/features/award/hooks/model";
import { useClaimAward } from "@/features/award/hooks/useClaimAward";
import AwarDeletedDialog from "@/features/corner/components/AwarDeletedDialog";
import AwardPendingDialog from "@/features/corner/components/AwardPendingDialog";
import DeleteCornerDialog from "@/features/corner/components/DeleteCornerDialog";
import { useRemoveAwardFromCornerMutation } from "@/features/corner/hooks/model";
import PostItem, { IDataPost } from "@/features/post/components/PostItem";
import PostPreview from "@/features/post/components/PostPreview";
import { TagList } from "@/features/post/components/TagList";
import { TagModal } from "@/features/post/components/TagModal";
import { useCreatePostMutation, useEditPostMutation } from "@/features/post/hooks/model";
import { useGeneratedSignedUrlMutation } from "@/features/settings/hooks/model";
import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { compressMainImage, compressMainImageJS } from "@/hooks/useOptimizedUploadPage";
import useUploadMultipleFiles from "@/hooks/useUploadFiles";
import { RootState } from "@/store/store";
import { ClaimStatus } from "@/types/models/claim";
import { ROUTER_HOME, ROUTER_MY_CORNER } from "@/types/models/path";
import { PREVIOUS_PAGE } from "@/utils/constant";
import { getFilename } from "@/utils/file-type";
import { capitalizeWords } from "@/utils/formatter";
import { COLOR_BLACK, COLOR_PRIMARY, COLOR_WHITE } from "@/utils/theme";
import { isHtmlContentValidRegex } from "@/utils/validate";
import { BProgress } from "@bprogress/core";
import { Close as CloseIcon } from "@mui/icons-material";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import EditIcon from "@mui/icons-material/Edit";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  alpha,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  Paper,
  styled,
  Theme,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Loading from "../common/Loading";
import NxButton from "../common/NxButton";
import SkeletonNxEditor from "../common/SkeletonNxEditor";
import UploadImages from "../common/UploadImages";
import ClaimedIcon from "../icon/ClaimedIcon";
import UnClaimedIcon from "../icon/UnClaimedIcon";

const NxEditor = dynamic(() => import("../common/NxEditor"), {
  ssr: false,
  loading: () => <SkeletonNxEditor></SkeletonNxEditor>,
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
  userId?: string;
  awardDeleted?: boolean;
  receiverDeleted?: boolean;
}

// Styled Components
const MainContainer = styled(Box)(({ theme }: { theme: Theme }) => ({
  backgroundImage: `url(${"/images/corner-bg.svg"})`,
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",
  objectFit: "cover",
  // height: "100vh !important",
  minHeight: "100vh !important",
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
    padding: "0px 16px",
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
    paddingTop: "80px",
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
  // width: 120,
  padding: "6px 20px",
  height: 32,
  borderRadius: "24px",
  fontSize: "14px",
  lineHeight: "20px",
  fontFamily: "Inter",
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
    top: "22px",
    right: "24px",
    width: 32,
    height: 32,
  },
  "@media (max-width:390px)": {},
}));

const ContentBox = styled(Box)(({ theme }: { theme: Theme }) => ({
  padding: theme.spacing(5),
  paddingTop: "16px",
  paddingBottom: "24px",
  textAlign: "center",
  [theme.breakpoints.down("md")]: {
    padding: theme.spacing(6),
  },
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(4),
    paddingTop: "16px",
    paddingBottom: "24px",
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

const DeleteIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  position: "absolute",
  right: "10px",
  cursor: "pointer",
  [theme.breakpoints.down("sm")]: {},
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
  // ".MuiPaper-root:hover &": {
  //   backgroundImage: "none",
  // },
  // ".MuiPaper-root:hover & img": {
  //   width: "250px !important",
  //   height: "250px !important",
  //   // transform: "scale(1.6)",
  //   transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
  // },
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
  fontWeight: "700",
  padding: "6px 16px",
  borderRadius: "24px",
  fontSize: "14px",
  marginBottom: "12px",
  [theme.breakpoints.down("sm")]: {
    fontSize: "14px",
  },
}));

const TitleText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: COLOR_BLACK,
  fontWeight: "700",
  marginBottom: "12px",
  lineHeight: "28px",
  fontSize: "20px",
  [theme.breakpoints.down("md")]: {
    fontSize: "20px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "20px",
    marginBottom: "12px",
    lineHeight: "28px",
  },
}));

const StatusBox = styled("div")(({ theme }: { theme: Theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  [theme.breakpoints.down("sm")]: {},
}));

export const PostPreviewActions = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  gap: 20,
  padding: "10px 14px",
  backgroundColor: "#F4F5F6",
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    justifyContent: "space-between",
    gap: 2,
    padding: "10px 14px",
  },
}));

const AIButton = styled(Button)(({ theme }) => ({
  background: "linear-gradient(90deg, #C2DBF3 0%, #F5F9FF 100%)",
  border: "1px solid #F4F5F6",
  borderRadius: "50px",
  textTransform: "none",
  height: "48px",
  paddingLeft: "32px",
  paddingRight: "32px",
  fontWeight: 400,
  color: COLOR_BLACK,
  gap: "6px",
  [theme.breakpoints.down("sm")]: {
    height: "32px",
    paddingLeft: "8px",
    paddingRight: "12px",
  },
}));

const PreviewButton = styled(Button)(({ theme }) => ({
  borderRadius: "50px",
  textTransform: "none",
  height: "48px",
  paddingLeft: "32px",
  paddingRight: "32px",
  fontWeight: 600,
  backgroundColor: COLOR_PRIMARY,
  [theme.breakpoints.down("sm")]: {
    height: "32px",
    paddingLeft: "16px",
    paddingRight: "16px",
  },
}));

const StatusText = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: "#141718",
  fontWeight: 600,
  fontSize: "16px",
  [theme.breakpoints.down("sm")]: {},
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

export default function CornerDetail({
  id = "",
  userId = "",
  awardDeleted = false,
  receiverDeleted = false,
}: AwardDetailProps) {
  const t = useTranslations("common");
  const tMess = useTranslations("message");
  const tTagModal = useTranslations("common.tagModal");
  const tException = useTranslations("common.notification.exception_popup");
  const currentLocale = useLocale();
  const router = useRouter();
  const theme = useTheme();
  const profile = useSelector((state: RootState) => state.authUser.current);
  const [imageError, setImageError] = useState<boolean>(false);
  const [editorContent, setEditorContent] = useState<string>("<p></p>");
  const [images, setImages] = useState<(File | string)[]>([]);
  const [isPreview, setIsPreview] = useState<boolean>(false);
  const [isPreviewModal, setIsPreviewModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [imageLoaded, setImageLoaded] = useState<boolean>(false);
  const [isShowPendingDialog, setIsShowPendingDialog] = useState<boolean>(false);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [openImage, setOpenImage] = useState(false);
  const [isShowVerifyDialog, setIsShowVerifyDialog] = useState<boolean>(false);
  const [generateAIStory] = useGenerateAIStoryMutation();
  const [isNxDialogOpen, setIsNxDialogOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [hasUsedAI, setHasUsedAI] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [caseDelete, setCaseDelete] = useState<number>(0);
  const [openDeletedDialog, setOpenDeletedDialog] = useState<boolean>(false);
  const [tagList, setTagList] = useState<any[]>([]);
  const [addTag, setAddTag] = useState<boolean>(false);

  const [createPostMutation] = useCreatePostMutation();
  const [editPostMutation] = useEditPostMutation();
  const [deleteCornerMutation, { loading: loadingDelete }] = useRemoveAwardFromCornerMutation();
  const [generatedSignedUrl] = useGeneratedSignedUrlMutation();
  const [requestClaimAwardMutation] = useRequestClaimAwardMutation();
  const { uploadFiles } = useUploadMultipleFiles();
  const { catchError, getGraphQLErrorMessage } = useError();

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
  const isFirstWrite = !isHtmlContentValidRegex(editorContent) && !hasUsedAI;

  const onComplete = (result: GetAwardDetailQuery) => {
    const isVerify = result?.awards_by_pk?.receivers.some((it) => it.claimStatusId === ClaimStatus.Verified);
    if (
      (!Boolean(userId) && !result?.awards_by_pk?.receivers?.[0].firstClaim) ||
      (Boolean(userId) &&
        userId === profile?.id &&
        Boolean((result?.awards_by_pk?.receivers?.length || 0) > 1) &&
        !isVerify)
    ) {
      setIsShowPendingDialog(true);
    }
  };
  const {
    data: claimAwardData,
    loading: loadingClaimAward,
    refetch,
  } = useClaimAward({
    awardId: id,
    userId: userId,
    onComplete,
  });

  const getClaimStatus = useMemo(() => {
    const isVi = currentLocale === "vi" ? true : false;

    return isVi
      ? claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name?.vi
      : claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatus?.name?.en;
  }, [claimAwardData?.awards_by_pk]);

  const isVerifyAward = useMemo(() => {
    if (!userId) {
      return (
        (claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Unverified &&
          claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim &&
          !claimAwardData?.awards_by_pk?.receivers?.[0]?.requestStatusId) ||
        claimAwardData?.awards_by_pk?.receivers?.[0]?.requestReup
      );
    }

    return (
      ((claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Unverified &&
        claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim &&
        !claimAwardData?.awards_by_pk?.receivers?.[0]?.requestStatusId) ||
        claimAwardData?.awards_by_pk?.receivers?.[0]?.requestReup) &&
      userId === profile?.id
    );
  }, [claimAwardData?.awards_by_pk]);

  const allowEdit = useMemo(() => {
    return !Boolean(userId) || (Boolean(userId) && userId === profile?.id);
  }, []);

  const allowDelete = useMemo(() => {
    return !Boolean(userId) || (Boolean(userId) && userId === profile?.id);
  }, []);

  const isMe = useMemo(() => {
    return !Boolean(userId) || (Boolean(userId) && userId === profile?.id);
  }, []);

  useEffect(() => {
    if (awardDeleted || receiverDeleted) {
      setOpenDeletedDialog(true);
    }
  }, [awardDeleted, receiverDeleted]);

  useEffect(() => {
    setTagList(
      claimAwardData?.awards_by_pk?.awardTags.map((tag) => {
        return { tagId: tag.tagId, name: tag.name };
      }) || [],
    );
  }, [claimAwardData?.awards_by_pk]);

  useEffect(() => {
    if (isVerifyAward) {
      toast.info(tMess("need_to_be_verified"), {
        toastId: "need-verify",
        className: "nx-toast",
        // bodyClassName: "nx-toast-body",
        // progressClassName: "nx-toast-progress",
      });
    }
  }, [isVerifyAward]);

  const dataPost = useMemo<IDataPost[]>(() => {
    return (claimAwardData?.awards_by_pk?.posts || []).map(
      (it) =>
        ({
          id: it?.id,
          sharingUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/c/${claimAwardData?.awards_by_pk?.slug}`,
          name: it?.user?.displayName || `${it?.user?.firstName ?? "-"} ${it?.user?.lastName ?? "-"}`,
          avatarUrl: it?.user?.avatarUrl || "",
          description: it?.caption || "",
          thumbnail:
            it?.media && it?.media?.length && it?.media?.[0] && it?.media?.[0]?.url
              ? it?.media?.[0]?.url
              : claimAwardData?.awards_by_pk?.imageUrl || "",
          images: it?.media && it?.media?.length ? it?.media.map((e) => e?.url || "") : [],
          updatedAt: it?.updatedAt || "",
          userId,
          award: {
            id,
            name: claimAwardData?.awards_by_pk?.name,
            imageUrl: claimAwardData?.awards_by_pk?.imageUrl,
          },
        } as IDataPost),
    );
  }, [claimAwardData?.awards_by_pk?.posts]);

  const handleContentChange = (content: string) => {
    setEditorContent(content);
  };

  const handleVerifyReward = async () => {
    setIsShowVerifyDialog(true);
  };

  const handlePreview = () => {
    // setIsPreview(true);
    setIsPreviewModal(true);
  };

  const handleEdit = () => {
    // setIsPreview(false);
    setIsPreviewModal(false);
  };

  const handleRequestClaimAward = async (data: {
    firstName: string;
    lastName: string;
    phone: string;
    photos: File[];
  }) => {
    setLoading(true);
    const form: RequestClaimAwardInput = {
      awardId: id,
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phone,
      photos: data.photos,
      reUp: true,
    };
    const allFilesToUpload: string[] = [];
    const tempFileImages = data.photos.filter((item) => typeof item !== "string");
    let uploadedImageUrls: string[] = [];
    let fileUploadImg: {
      name: string;
      url: string;
    }[] = [];
    if (tempFileImages.length !== 0) {
      const fileArray = Array.from(tempFileImages) as File[];
      const processedFiles = await Promise.all(
        fileArray.map(async (file) => {
          const [fullSize] = await Promise.all([compressMainImageJS(file)]);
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
          const selectedImage = processedFiles[index].fullSize;

          return uploadFiles(download_url!, [selectedImage as File])
            .then((result) => {
              return result[0];
            })
            .catch((err) => {
              setLoading(false);
              toast.error(catchError(err));

              return;
            });
        });
        uploadedImageUrls = (await Promise.all(uploadPromises)).filter(Boolean) as string[];
        fileUploadImg = uploadedImageUrls.map((url, index) => ({
          url: url,
          // name: tempFileImages[index]?.name || `file_${index}`,
          // mimeType: tempFileImages[index]?.type || "image/png",
          // size: tempFileImages[index]?.size || 0,
          name: processedFiles[index].fullSize.name || `file_${index}`,
          mimeType: processedFiles[index].fullSize.type || "image/png",
          size: processedFiles[index].fullSize.size || 0,
        }));
        try {
          const result = await withMutation(requestClaimAwardMutation)({
            variables: {
              form: {
                ...form,
                photos: fileUploadImg,
              },
            },
          });
          toast.success(result.requestClaimAward.message);
          refetch();
          setLoading(false);
          setIsShowVerifyDialog(false);
        } catch (err) {
          toast.error(getGraphQLErrorMessage(err as any));
          setLoading(false);
        }
      }
    }
  };

  const handlePost = async () => {
    if (!isHtmlContentValidRegex(editorContent) && images?.length === 0) return;
    setLoading(true);
    const tempFileImages = images.filter((item) => typeof item !== "string");
    const tempStringImages = images.filter((item) => typeof item === "string");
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
          const selectedImage = processedFiles[index].fullSize;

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
          name: processedFiles[index].fullSize.name || `file_${index}`,
          mimeType: processedFiles[index].fullSize.type || "image/png",
          size: processedFiles[index].fullSize.size || 0,
        }));
      }
    }

    if (isEdit) {
      await withMutation(editPostMutation)({
        variables: {
          form: {
            postId: dataPost?.[0]?.id,
            caption: editorContent,
            privacyId: "private",
            media: [
              ...(tempStringImages || []).map((it) => {
                return {
                  url: it,
                  name: getFilename(it),
                  mimeType: "image/png",
                  size: 0,
                };
              }),
              ...uploadedImage,
            ],
          },
        },
      })
        .then(async (result) => {
          toast.success(result.editPost?.message);
          refetch();
          setIsEdit(false);
          setIsPreviewModal(false);
          setEditorContent("");
          setLoading(false);
        })
        .catch((err) => {
          toast.error(getGraphQLErrorMessage(err));
          setLoading(false);
        });

      return;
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

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleOpenImage = () => {
    if (!claimAwardData?.awards_by_pk?.imageUrl) return;
    setOpenImage(true);
  };

  const handleOpenEdit = () => {
    setIsEdit(true);
    setEditorContent(dataPost?.[0]?.description);
    setImages(dataPost?.[0]?.images || []);
  };

  const handleOpenDelete = () => {
    if (!claimAwardData?.awards_by_pk?.receivers?.[0]?.requestStatusId) {
      setCaseDelete(1);
    } else if (
      claimAwardData?.awards_by_pk?.receivers?.[0]?.requestStatusId &&
      claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Unverified
    ) {
      setCaseDelete(2);
    } else if (claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Verified) {
      setCaseDelete(3);
    }
    setOpenDelete(true);
  };

  const handleDeleteCorner = async () => {
    await withMutation(deleteCornerMutation)({
      variables: {
        form: {
          awardId: id as string,
        },
      },
    })
      .then(async (result) => {
        toast.success(result.removeAwardFromCorner.message);
        BProgress.start();
        router.push(ROUTER_HOME);
      })
      .catch((err) => {
        toast.error(getGraphQLErrorMessage(err));
      });
  };

  const handleClose = () => {
    BProgress.start();
    const previousPage = sessionStorage.getItem(PREVIOUS_PAGE);
    if (previousPage) {
      sessionStorage.removeItem(PREVIOUS_PAGE);
      router.back();
    } else {
      window.location.href = ROUTER_HOME;
    }
  };

  return (
    <MainContainer>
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
          if (!profile) {
            handleClose();
          } else {
            BProgress.start();
            if (userId) {
              handleClose();
            }
            router.push(ROUTER_MY_CORNER);
          }
        }}
      >
        {isMobile ? <CloseIcon /> : t("close")}
      </NxButton>
      <StyledContainer>
        {loadingClaimAward ? (
          <Loading></Loading>
        ) : (
          <>
            <GlassCard elevation={0}>
              <ContentBox>
                {allowDelete ? (
                  <DeleteIcon>
                    <DeleteForeverIcon onClick={handleOpenDelete} sx={{ color: "red" }} />
                  </DeleteIcon>
                ) : (
                  <></>
                )}
                <TrophyContainer>
                  <GoldenRing elevation={0}>
                    <TrophyImageBox>
                      {!imageLoaded && <Loading></Loading>}
                      {claimAwardData?.awards_by_pk?.imageUrl && (
                        <Image
                          src={claimAwardData?.awards_by_pk?.imageUrl ?? "/images/cup.png"}
                          alt="Trophy"
                          loading="eager"
                          priority={true}
                          width={250}
                          height={250}
                          style={{
                            objectFit: "contain",
                            display: imageLoaded ? "block" : "none",
                            cursor: "pointer",
                            transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
                          }}
                          onLoadingComplete={handleImageLoad}
                          onClick={handleOpenImage}
                        />
                      )}
                    </TrophyImageBox>
                  </GoldenRing>
                </TrophyContainer>

                <YearText variant="h6">{claimAwardData?.awards_by_pk?.order?.year || "--"}</YearText>

                <TitleText variant="h3">{capitalizeWords(claimAwardData?.awards_by_pk?.name || "")}</TitleText>
                {tagList.length ? (
                  <Box
                    sx={{ margin: "12px 0px", display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}
                  >
                    <TagList
                      tags={tagList || []}
                      userId={userId}
                      setAddTag={setAddTag}
                      firstClaim={claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim}
                    ></TagList>
                    {/* {allowEdit && (
                      <PencilIcon
                        sx={{ cursor: "pointer", marginLeft: "8px" }}
                        onClick={() => {
                          setAddTag(true);
                        }}
                      />
                    )} */}
                  </Box>
                ) : (
                  allowEdit && (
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
                  )
                )}
                <StatusBox>
                  <Image
                    src={`${
                      Boolean(claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.avatarUrl)
                        ? claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.avatarUrl
                        : "/images/avatar-default.svg"
                    }`}
                    loading="lazy"
                    width={24}
                    height={24}
                    style={{ borderRadius: "50%" }}
                    alt="avatar-default"
                  />
                  <StatusText>{claimAwardData?.awards_by_pk?.receivers?.[0]?.receiver?.displayName}</StatusText>
                  <div style={{ marginTop: "5px" }}>
                    <Tooltip title={getClaimStatus} placement="top">
                      {claimAwardData?.awards_by_pk?.receivers?.[0]?.claimStatusId === ClaimStatus.Verified ? (
                        <ClaimedIcon></ClaimedIcon>
                      ) : (
                        <UnClaimedIcon></UnClaimedIcon>
                      )}
                    </Tooltip>
                  </div>
                </StatusBox>

                {isVerifyAward && (
                  <Button
                    loading={loading}
                    disabled={loading}
                    variant="contained"
                    sx={{
                      borderRadius: "50px",
                      textTransform: "none",
                      px: 4,
                      fontWeight: 600,
                      backgroundColor: COLOR_PRIMARY,
                      marginTop: "10px",
                    }}
                    onClick={handleVerifyReward}
                  >
                    {t("verify_award")}
                  </Button>
                )}
              </ContentBox>
            </GlassCard>

            {((claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim &&
              !isPreview &&
              !Boolean(dataPost?.length) &&
              isMe) ||
              Boolean(dataPost?.length)) && (
              <Box sx={{ position: "relative" }}>
                <NutOne src="/images/nut.svg" alt="nut1" />
                <NutTwo src="/images/nut.svg" alt="nut2" />
              </Box>
            )}

            {(claimAwardData?.awards_by_pk?.receivers?.[0]?.firstClaim && isMe) || Boolean(dataPost?.length) ? (
              <GlassCard elevation={0} sx={{ mt: 4, backgroundColor: "rgba(255, 255, 255, 0.8)" }}>
                {isPreview ? (
                  <Box
                    sx={{
                      padding: "24px 24px 10px 24px",
                      "@media (max-width:600px)": {
                        padding: 0,
                      },
                    }}
                  >
                    <PostPreview
                      isNotTitle={true}
                      fullWidth={!isMobile}
                      isPreview={true}
                      description={editorContent}
                      thumbnail={images && images[0] ? window.URL.createObjectURL(images[0] as File) : ""}
                      images={images.map((it) => window.URL.createObjectURL(it as File))}
                      imgAward={claimAwardData?.awards_by_pk?.imageUrl || ""}
                      awardName={claimAwardData?.awards_by_pk?.name || ""}
                    />
                  </Box>
                ) : Boolean(dataPost?.length) && !isEdit ? (
                  <Box sx={{ padding: "22px 14px 0px 14px", position: "relative" }}>
                    {allowEdit && (
                      <EditIcon
                        onClick={handleOpenEdit}
                        sx={{ cursor: "pointer", position: "absolute", fontSize: "18px", top: "45px", right: "46px" }}
                      />
                    )}
                    {dataPost.map((post) => (
                      <Box key={post.id}>
                        {/* <Banner imgAward={post?.award?.imageUrl || ""} awardName={post?.award?.name || ""} /> */}
                        <PostItem data={post} isHtml />
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Box sx={{ position: "relative" }}>
                    {isEdit ? (
                      <HighlightOffIcon
                        onClick={() => {
                          setIsEdit(false);
                        }}
                        sx={{ position: "absolute", right: "10px", top: "10px", cursor: "pointer" }}
                      />
                    ) : (
                      <></>
                    )}
                    <NxEditor
                      initialContent={editorContent}
                      onChange={handleContentChange}
                      isCustomerBg={true}
                      sx={{ my: 4 }}
                    />
                    <Box
                      sx={{
                        padding: "10px 14px",
                        maxWidth: "630px !important",
                        [theme.breakpoints.down("sm")]: { padding: "4px 14px", maxWidth: "310px !important" },
                      }}
                    >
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
                          paddingLeft: "60px !important",
                          paddingRight: "60px !important",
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
                      disabled={loading || (!isHtmlContentValidRegex(editorContent) && images?.length === 0)}
                      variant="contained"
                      sx={{
                        borderRadius: "50px",
                        textTransform: "none",
                        "@media (max-width:390px)": {
                          paddingLeft: "60px !important",
                          paddingRight: "60px !important",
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
                ) : Boolean(dataPost?.length) && !isEdit ? (
                  <></>
                ) : (
                  <PostPreviewActions>
                    <AIButton
                      onClick={() => setIsNxDialogOpen(true)}
                      startIcon={<Image src="/images/AI_Chatbot.svg" alt="AI Chatbot" width={24} height={24} />}
                    >
                      {isFirstWrite ? t("write_with_AI") : t("rewrite_with_AI")}
                    </AIButton>
                    <PreviewButton variant="contained" onClick={handlePreview}>
                      {t("preview")}
                    </PreviewButton>
                  </PostPreviewActions>
                )}
              </GlassCard>
            ) : (
              <Box sx={{ paddingBottom: "460px" }}></Box>
            )}
          </>
        )}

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
          styles={{
            container: { background: "#E0E2E5" },
          }}
        />

        <AwardPendingDialog
          open={isShowPendingDialog}
          onClose={() => {
            // router.push(ROUTER_MY_CORNER);
            setIsShowPendingDialog(false);
          }}
        />

        <VerifyAwardDialog
          profile={profile}
          open={isShowVerifyDialog}
          onClose={() => setIsShowVerifyDialog(false)}
          onConfirm={handleRequestClaimAward}
        />

        <PreviewAwardDialog
          open={isPreviewModal}
          onClose={() => setIsPreviewModal(false)}
          onEdit={handleEdit}
          onPost={handlePost}
          loading={loading}
          editorContent={editorContent}
          images={images.map((img) => (typeof img === "string" ? img : window.URL.createObjectURL(img)))}
          claimedAward={claimAwardData as GetAwardDetailQuery}
          disabled={!isHtmlContentValidRegex(editorContent) && images?.length === 0}
          tagList={tagList}
        />

        <WriteAIDialog open={isNxDialogOpen} onClose={() => setIsNxDialogOpen(false)} onApply={handleRewriteWithAI} />

        <AwarDeletedDialog
          open={openDeletedDialog}
          isReceiverDeleted={receiverDeleted}
          title={awardDeleted ? tException("award_not_found.title") : tException("award_corner_not_found.title")}
        />

        <DeleteCornerDialog
          open={openDelete}
          loading={false}
          caseDelete={caseDelete}
          onCancel={() => {
            setOpenDelete(false);
          }}
          onConfirm={handleDeleteCorner}
        />

        {addTag && (
          <TagModal
            label={tagList ? tTagModal("edit_tag") : tTagModal("add_tag")}
            open={addTag}
            onClose={() => setAddTag(false)}
            tags={tagList || []}
            receiversId={claimAwardData?.awards_by_pk?.receivers?.[0]?.id || ""}
            // availableTags={data?.tags || []}
            onSave={(value) => {
              setTagList(value);
            }}
          />
        )}
      </StyledContainer>
    </MainContainer>
  );
}
