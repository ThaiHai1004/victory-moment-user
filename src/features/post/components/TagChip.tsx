"use client";

import { BProgress } from "@bprogress/core";
import { Box, Chip, ClickAwayListener, Popper, styled } from "@mui/material";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const StyledChip = styled(Chip)(() => ({
  backgroundColor: "#f5f5f5",
  color: "#333",
  fontSize: "14px",
  height: "32px",
  borderRadius: "16px",
  cursor: "pointer",

  "&:hover": {
    color: "#E61D57",
    backgroundColor: "rgba(230, 29, 87, 0.1) !important",
    fontWeight: 600,
    border: "1px solid #E61D57 !important",
  },
}));

interface Tag {
  label: string;
}

interface TagChipsProps {
  tags: Tag[];
  maxVisible?: number;
}

const TagChips: React.FC<TagChipsProps> = ({ tags, maxVisible = 2 }) => {
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const visibleTags = tags.slice(0, maxVisible);
  const remainingTags = tags.slice(maxVisible);

  const open = Boolean(anchorEl);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
      {visibleTags.map((tag) => (
        <StyledChip
          key={tag.label}
          label={tag.label}
          onClick={() => {
            BProgress.start();
            router.push(`/search-detail/tag?q=${encodeURIComponent(tag.label)}`);
          }}
        />
      ))}

      {remainingTags.length > 0 && (
        <>
          <StyledChip
            label={`+${remainingTags.length}`}
            onClick={(e) => setAnchorEl(anchorEl ? null : e.currentTarget)}
          />

          <Popper open={open} anchorEl={anchorEl} placement="bottom-start">
            <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
              <Box
                sx={{
                  mt: 1,
                  p: 2,
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  maxWidth: 400,
                  bgcolor: "background.paper",
                  borderRadius: 2,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              >
                {remainingTags.map((tag) => (
                  <StyledChip
                    key={tag.label}
                    label={tag.label}
                    onClick={() => {
                      BProgress.start();
                      router.push(`/search-detail/tag?q=${encodeURIComponent(tag.label)}`);
                    }}
                  />
                ))}
              </Box>
            </ClickAwayListener>
          </Popper>
        </>
      )}
    </Box>
  );
};

export default TagChips;
