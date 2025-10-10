"use client";

import { Chip, IconButton, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useRef, useState, useEffect, useCallback } from "react";
import { useTranslations } from "next-intl";
import ScrollContainer from "react-indiana-drag-scroll";

import "./styles.css";

const FilterWrapper = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  position: "relative",
  [theme.breakpoints.down("sm")]: {
    width: "-webkit-fill-available",
  },
}));

const FilterContainer = styled(ScrollContainer as any)(({ theme }) => ({
  display: "flex",
  gap: 6,
  overflowX: "auto",
  scrollBehavior: "smooth",
  flex: 1,
  cursor: "grab",
  "&:active": {
    cursor: "grabbing",
  },
  "&::-webkit-scrollbar": {
    display: "none",
  },
  msOverflowStyle: "none",
  scrollbarWidth: "none",
  [theme.breakpoints.down("sm")]: {
    gap: 8,
    width: "100px",
  },
}));

const IconButtonOverlay = styled(IconButton)(({ theme }) => ({
  width: "35px",
  height: "35px",
  "& .MuiSvgIcon-root": {
    width: "25px",
    height: "25px",
  },
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 2,
  background: "#fff",
  boxShadow: "0px 0px 4px 0px rgba(224, 226, 229, 1)",
  transition: "opacity 0.2s ease-in-out",
  "&:hover": {
    background: "#f5f5f5",
  },
  [theme.breakpoints.down("sm")]: {
    width: "28px",
    height: "28px",
    "& .MuiSvgIcon-root": {
      width: "20px",
      height: "20px",
    },
  },
}));

type IProps = {
  onFilter: (val: string) => void;
};

export default function FilterSuggestionDate({ onFilter }: IProps) {
  const t = useTranslations("common.filter");
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const scrollRef = useRef<ScrollContainer>(null);
  const [active, setActive] = useState<string>("all");
  const [isStart, setIsStart] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const dataOptions = [
    {
      id: "all",
      name: t("all"),
    },
    {
      id: "today",
      name: t("today"),
    },
    {
      id: "yesterday",
      name: t("yesterday"),
    },
    {
      id: "this_week",
      name: t("this_week"),
    },
    {
      id: "last_week",
      name: t("last_week"),
    },
  ];

  const checkScrollPosition = useCallback(() => {
    if (scrollRef.current && scrollRef.current.getElement) {
      const container = scrollRef.current.getElement();
      const { scrollLeft, scrollWidth, clientWidth } = container;

      const atStart = scrollLeft <= 1;
      const atEnd = Math.ceil(scrollLeft + clientWidth) >= scrollWidth - 1;

      if (atStart !== isStart) setIsStart(atStart);
      if (atEnd !== isEnd) setIsEnd(atEnd);
    }
  }, [isStart, isEnd]);

  const handleScroll = useCallback((direction: "left" | "right") => {
    if (scrollRef.current && scrollRef.current.getElement) {
      const container = scrollRef.current.getElement();
      const { clientWidth } = container;
      container.scrollBy({
        left: direction === "left" ? -clientWidth / 2 : clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, []);


  useEffect(() => {
    checkScrollPosition();
    const handleResize = () => {
      checkScrollPosition();
    };
    window.addEventListener("resize", handleResize);
    const timer = setTimeout(checkScrollPosition, 100);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(timer);
    };
  }, [checkScrollPosition]);

  return (
    <FilterWrapper>
      {!isStart && (
        <IconButtonOverlay sx={{ left: 0 }} onClick={() => handleScroll("left")}>
          <ChevronLeft />
        </IconButtonOverlay>
      )}
      <FilterContainer
        ref={scrollRef}
        className="filter-container"
        hideScrollbars={true}
        onScroll={checkScrollPosition}
      >
        {dataOptions.map((item) => (
          <Chip
            label={item.name}
            key={item.id}
            className="font-primary"
            variant="outlined"
            onClick={() => {
              setActive(item.id);
              onFilter(item.id);
            }}
            sx={{
              cursor: "pointer",
              borderRadius: "99px",
              fontSize: "14px",
              height: "34px",
              marginRight: "2px",
              flexShrink: 0,
              span: {
                padding: "1px 12px",
              },
              ...(active === item.id && {
                color: "#E61D57",
                backgroundColor: "rgba(230, 29, 87, 0.1)",
                fontWeight: 600,
                border: "1px solid #E61D57",
              }),
              "&:hover": {
                color: "#E61D57",
                backgroundColor: "rgba(230, 29, 87, 0.1) !important",
                fontWeight: 600,
                border: "1px solid #E61D57 !important",
              },
            }}
          />
        ))}
      </FilterContainer>
      {!isEnd && (
        <IconButtonOverlay sx={{ right: 0 }} onClick={() => handleScroll("right")}>
          <ChevronRight />
        </IconButtonOverlay>
      )}
    </FilterWrapper>
  );
}
