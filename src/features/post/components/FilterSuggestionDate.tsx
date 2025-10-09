"use client";

import { Chip, IconButton, useMediaQuery } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useRef, useState } from "react";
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
  "-ms-overflow-style": "none",
  "scrollbar-width": "none",
  [theme.breakpoints.down("sm")]: {
    gap: 8,
    width: "100px",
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
  const [countScroll, setCountScroll] = useState<number>(0);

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
    // {
    //   id: "this_month",
    //   name: t("this_month"),
    // },
    // {
    //   id: "last_month",
    //   name: t("last_month"),
    // },
  ];

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current && scrollRef.current.getElement) {
      const container = scrollRef.current.getElement();
      const { clientWidth } = container;
      container.scrollBy({
        left: direction === "left" ? -clientWidth / 2 : clientWidth / 2,
        behavior: "smooth",
      });
    }
  };

  return (
    <FilterWrapper>
      {/* {Boolean(countScroll) && (
        <IconButton
          onClick={() => {
            handleScroll("left");
            setCountScroll((prev) => prev - 1);
          }}
        >
          <ChevronLeft />
        </IconButton>
      )} */}

      <FilterContainer ref={scrollRef} className="filter-container" hideScrollbars={true}>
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

      {/* {isMobile && (
        <IconButton
          sx={{ height: "34px", width: "34px", boxShadow: "0px 0px 4px 0px rgba(224, 226, 229, 1)" }}
          onClick={() => {
            handleScroll("right");
            if (countScroll <= 1 && !isMobile) {
              setCountScroll((prev) => prev + 1);

              return;
            }

            setCountScroll((prev) => prev + 1);
          }}
        >
          <ChevronRight />
        </IconButton>
      )} */}
    </FilterWrapper>
  );
}
