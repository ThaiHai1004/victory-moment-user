"use client";

import PencilIcon from "@/components/icon/Pencil";
import { AwardTagInput } from "@/data-access/generated/controller-types";
import { RootState } from "@/store/store";
import { BProgress } from "@bprogress/core";
import { Box, Popover, styled } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";

const TagText = styled("span")({
  color: "#777E90",
  fontSize: "14px",
  cursor: "pointer",
  transition: "color 0.2s ease",
  padding: "2px 2px",
  "&:hover": {
    color: "#666",
  },
});

const Divider = styled("span")({
  color: "#ccc",
  margin: "0 8px",
  fontSize: "10px",
  userSelect: "none",
});

export interface Tag {
  label: string;
  id: string;
}

interface TagListWithMoreProps {
  tags: AwardTagInput[];
  maxVisible?: number;
  align?: "left" | "center" | "right";
  onlyView?: boolean;
  userId?: string;
  setAddTag?: (value: boolean) => void;
  firstClaim?: boolean;
}

export const TagList: React.FC<TagListWithMoreProps> = ({
  tags,
  maxVisible = 3,
  align = "center",
  onlyView = false,
  userId,
  setAddTag = () => {},
  firstClaim,
}) => {
  const router = useRouter();
  const profile = useSelector((state: RootState) => state.authUser.current);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const visibleTags = tags.slice(0, maxVisible);
  const hiddenTags = tags.slice(maxVisible);

  const open = Boolean(anchorEl);

  const allowEdit = useMemo(() => {
    return !Boolean(userId) || (Boolean(userId) && userId === profile?.id);
  }, []);

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const renderTags = (list: AwardTagInput[]) =>
    list.map((tag, index) => (
      <React.Fragment key={tag.name}>
        <TagText
          onClick={() => {
            BProgress.start();
            router.push(`/search-detail/tag?q=${encodeURIComponent(tag.name)}`);
          }}
          sx={{
            ...(onlyView
              ? {}
              : {
                  "&:hover": {
                    color: "#E61D57",
                    fontWeight: 600,
                  },
                }),
          }}
        >
          {tag.name}
        </TagText>
        {index < list.length - 1 && <Divider>|</Divider>}
      </React.Fragment>
    ));

  return (
    <>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: align }}>
        {renderTags(visibleTags)}

        {hiddenTags.length > 0 && (
          <>
            <Divider>|</Divider>
            <TagText
              onClick={onlyView ? () => {} : handleOpen}
              sx={{
                ...(onlyView
                  ? {}
                  : {
                      "&:hover": {
                        color: "#E61D57",
                        fontWeight: 600,
                      },
                    }),
              }}
            >
              +{hiddenTags.length}
            </TagText>
          </>
        )}

        {allowEdit && firstClaim && (
          <PencilIcon
            sx={{
              cursor: "pointer",
              marginLeft: "8px",
              marginTop: "2px",
            }}
            onClick={() => {
              setAddTag(true);
            }}
          />
        )}
      </Box>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        disableScrollLock
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: {
            mt: 1,
            p: 2,
            borderRadius: "8px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>{renderTags(hiddenTags)}</Box>
      </Popover>
    </>
  );
};
