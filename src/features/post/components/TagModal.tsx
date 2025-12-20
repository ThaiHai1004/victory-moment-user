"use client";

import { withMutation } from "@/graphql/graphql-utils";
import useError from "@/hooks/useError";
import { COLOR_PRIMARY } from "@/utils/theme";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import {
  Box,
  Button,
  Chip,
  ClickAwayListener,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItemButton,
  Paper,
  Popper,
  styled,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import React, { KeyboardEvent, useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useGetTagListQuery, useUpsertAwardTagMutation } from "../hooks/model";

const StyledDialog = styled(Dialog)({
  "& .MuiDialog-paper": {
    borderRadius: "12px",
    paddingBottom: "16px",
    maxWidth: "600px",
    width: "100%",
  },
});

const StyledDialogTitle = styled(DialogTitle)(({ theme }) => ({
  fontSize: "24px",
  fontWeight: 600,
  textAlign: "center",
  borderBottom: "1px solid #e0e0e0",
  position: "relative",

  [theme.breakpoints.down("sm")]: {
    fontSize: "18px",
  },
}));

const StyledDialogContent = styled(DialogContent)({
  padding: "24px",
});

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  right: 16,
  top: 16,
  color: "#666",

  [theme.breakpoints.down("sm")]: {
    right: 8,
    top: 10,
  },
}));

const StyledTextField = styled(TextField)({
  "& .MuiOutlinedInput-root": {
    borderRadius: "24px",
    backgroundColor: "#f8f8f8",
    height: "44px",
    paddingRight: "8px",
    "& fieldset": {
      borderColor: "#e0e0e0",
    },
    "&:hover fieldset": {
      borderColor: "#ccc",
    },
    "&.Mui-focused fieldset": {
      borderColor: COLOR_PRIMARY,
    },
    "& input": {
      padding: "10px 16px",
      fontSize: "13px",
      lineHeight: "20px",
    },
  },
});

const TagChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "highlight",
})<{ highlight?: boolean }>(({ highlight }) => ({
  backgroundColor: highlight ? "rgba(230, 29, 87, 0.1)" : "#f5f5f5",
  border: "none",
  color: highlight ? "#E61D57" : "#333",
  fontSize: "14px",
  fontWeight: highlight ? 600 : 400,
  padding: "6px 12px",
  height: "36px",
  borderRadius: "18px",
  margin: "4px",
  transition: "all 0.3s ease",
  "& .MuiChip-label": {
    padding: "0 8px",
  },
  "& .MuiChip-deleteIcon": {
    color: highlight ? "#E61D57" : "#666",
    fontSize: "18px",
    "&:hover": {
      color: "#E61D57",
    },
  },
}));

const SaveButton = styled(Button)(({ theme }) => ({
  width: "40%",
  backgroundColor: COLOR_PRIMARY,
  color: "white",
  borderRadius: "24px",
  padding: "10px 20px", // desktop
  textTransform: "none",
  fontSize: "14px", // desktop
  fontWeight: 500,

  "&:hover": {
    backgroundColor: COLOR_PRIMARY,
    fontWeight: 600,
  },

  "&.Mui-disabled": {
    backgroundColor: "#C7C7C7",
    color: "#7A7A7A",
    cursor: "not-allowed",
  },

  [theme.breakpoints.down("sm")]: {
    width: "48%",
    padding: "8px 14px",
    fontSize: "12px",
    borderRadius: "20px",
  },
}));

const CancelButton = styled(Button)(({ theme }) => ({
  width: "40%",
  borderRadius: "24px",
  padding: "10px 20px", // desktop
  textTransform: "none",
  fontSize: "14px",
  fontWeight: 500,
  color: "#666",
  border: "1px solid #e0e0e0",

  "&:hover": {
    color: "#E61D57",
    backgroundColor: "rgba(230, 29, 87, 0.1) !important",
    fontWeight: 600,
    border: "1px solid #E61D57 !important",
  },

  [theme.breakpoints.down("sm")]: {
    width: "48%",
    padding: "8px 14px",
    fontSize: "12px",
    borderRadius: "20px",
  },
}));

interface TagModalProps {
  label: string;
  open: boolean;
  onClose: () => void;
  tags?: any[];
  receiversId: string;
  onSave: (tags: any[]) => void;
}

export const TagModal: React.FC<TagModalProps> = ({ open = false, onClose, label, tags, receiversId, onSave }) => {
  const tButton = useTranslations("common.button");
  const tTagModal = useTranslations("common.tagModal");
  const [selectedTags, setSelectedTags] = useState<any[]>(tags || []);
  const [inputValue, setInputValue] = useState<string>("");
  const [highlightTag, setHighlightTag] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [loadingSubmitAddTag, setLoadingSubmitAddTag] = useState(false);
  const anchorRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [upsertAwardTagMutation] = useUpsertAwardTagMutation();
  const { catchError, getGraphQLErrorMessage } = useError();

  const { data } = useGetTagListQuery({
    variables: {
      order_by: {
        createdAt: "desc",
      },
    },
  });

  const filteredTags = useMemo(() => {
    return (
      data?.tags.filter(
        (tag) => tag.name?.toLowerCase().includes(inputValue.toLowerCase()) && !selectedTags.includes(tag.name),
      ) || []
    );
  }, [data, inputValue, selectedTags]);

  const handleDeleteTag = (tagToDelete: string) => {
    setSelectedTags(selectedTags.filter((tag) => tag.name !== tagToDelete));
  };

  const addTag = (rawValue: string) => {
    const trimmedValue = rawValue.trim();
    if (!trimmedValue) return;

    const existingTag = selectedTags.find((tag) => tag.name?.toLowerCase() === trimmedValue.toLowerCase());

    if (existingTag) {
      setHighlightTag(existingTag.name);
      setInputValue("");

      setTimeout(() => setHighlightTag(null), 2000);
    } else {
      setSelectedTags([...selectedTags, { tagId: null, name: trimmedValue }]);
      setInputValue("");
    }

    setOpenDropdown(false);
  };

  const handleAddTag = (tag: string) => {
    addTag(tag);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTag(inputValue);
      inputRef.current?.blur();
    }
  };

  const validateInputBeforeAction = (): boolean => {
    const value = inputValue.trim();

    if (!value) {
      return true;
    }

    const exists = selectedTags.some((tag) => tag.name?.toLowerCase() === value.toLowerCase());

    if (!exists) {
      setInputError(tTagModal("error_not_added"));
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateInputBeforeAction()) return;

    setLoadingSubmitAddTag(true);

    await withMutation(upsertAwardTagMutation)({
      variables: {
        form: {
          awardReceiverId: receiversId,
          tags: selectedTags,
        },
      },
    })
      .then(async (result) => {
        setLoadingSubmitAddTag(false);
        onSave(selectedTags);
        toast.success(tTagModal("added"));
        onClose();
      })
      .catch((err) => {
        setLoadingSubmitAddTag(false);
        toast.error(getGraphQLErrorMessage(err));
      });
  };

  const handleClose = () => {
    setInputValue("");
    setHighlightTag(null);
    setOpenDropdown(false);
    setInputError(null);
    onClose();
  };

  const handleRequestClose = () => {
    if (!validateInputBeforeAction()) return;
    handleClose();
  };

  const [inputError, setInputError] = useState<string | null>(null);

  return (
    <StyledDialog open={open} onClose={handleRequestClose} maxWidth="sm" fullWidth>
      <StyledDialogTitle>
        {label}
        <CloseButton onClick={handleRequestClose}>
          <CloseIcon />
        </CloseButton>
      </StyledDialogTitle>

      <StyledDialogContent>
        <Box sx={{ mb: 2 }}>
          <Box sx={{ fontSize: "14px", color: "#141718", padding: "20px 0px" }}>{tTagModal("description")}</Box>

          <ClickAwayListener onClickAway={() => setOpenDropdown(false)}>
            <Box ref={anchorRef}>
              <StyledTextField
                inputRef={inputRef}
                fullWidth
                placeholder={tTagModal("input_placeholder")}
                value={inputValue}
                onFocus={() => {
                  setOpenDropdown(true);
                  setInputError(null);
                }}
                error={!!inputError}
                helperText={inputError}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setOpenDropdown(true);
                  setInputError(null);
                }}
                onKeyDown={handleKeyDown}
                InputProps={{
                  endAdornment: <KeyboardArrowDownIcon sx={{ color: "#999" }} />,
                }}
              />

              <Popper
                open={openDropdown && filteredTags.length > 0}
                anchorEl={anchorRef.current}
                placement="bottom-start"
                style={{ zIndex: 1300, width: anchorRef.current?.offsetWidth }}
              >
                <Paper
                  sx={{
                    mt: 1,
                    borderRadius: "12px",
                    maxHeight: "200px",
                    overflowY: "auto",
                  }}
                >
                  <List>
                    {filteredTags.map((tag) => (
                      <ListItemButton
                        key={tag.id}
                        sx={{
                          "&:hover": {
                            color: "#E61D57",
                            backgroundColor: "rgba(230, 29, 87, 0.1) !important",
                            fontWeight: 600,
                          },
                        }}
                        onClick={() => handleAddTag(tag.name)}
                      >
                        {tag.name}
                      </ListItemButton>
                    ))}
                  </List>
                </Paper>
              </Popper>
            </Box>
          </ClickAwayListener>
        </Box>

        <Box
          sx={{
            backgroundColor: "#fafafa",
            border: "1px solid #e0e0e0",
            borderRadius: "12px",
            padding: "16px",
            minHeight: "120px",
            display: "flex",
            flexWrap: "wrap",
            alignContent: "flex-start",
          }}
        >
          {selectedTags.map((tag, index) => (
            <TagChip
              key={tag.id || index}
              label={tag.name}
              onDelete={() => handleDeleteTag(tag.name)}
              highlight={highlightTag === tag.name}
            />
          ))}
        </Box>
      </StyledDialogContent>

      <DialogActions sx={{ justifyContent: "space-between", padding: "16px 24px" }}>
        <CancelButton onClick={handleRequestClose}>{tButton("cancel")}</CancelButton>
        <SaveButton onClick={handleSave} disabled={!selectedTags.length || loadingSubmitAddTag}>
          {loadingSubmitAddTag ? tButton("saving") : tButton("save")}
        </SaveButton>
      </DialogActions>
    </StyledDialog>
  );
};
