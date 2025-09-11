"use client";

import { Chip } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useState } from "react";

import "./styles.css";

const FilterContainer = styled("div")(({ theme }) => ({
  display: "flex",
  gap: 6,
  overflowX: "auto",
  overflow: "auto",
  scrollbarWidth: "thin",
  scrollbarColor: "#bbb transparent",
  "&::-webkit-scrollbar": {
    height: 6,
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent",
  },
  "&::-webkit-scrollbar-thumb": {
    background: "#bbb",
    borderRadius: 8,
  },
  "&::-webkit-scrollbar-thumb:hover": {
    background: "#999",
  },
  [theme.breakpoints.down("sm")]: {
    display: "flex",
    gap: 8,
    overflowX: "auto",
    overflow: "auto",
  },
}));

export default function FilterSuggestionDate() {
  const t = useTranslations("common.filter");
  const [active, setActive] = useState<string>("all");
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
    {
      id: "this_month",
      name: t("this_month"),
    },
    {
      id: "last_month",
      name: t("last_month"),
    },
  ];

  return (
    <FilterContainer className="filter-container">
      {dataOptions.map((item) => (
        <Chip
          label={item.name}
          key={item.id}
          className="font-primary"
          variant="outlined"
          onClick={() => {
            setActive(item.id);
          }}
          sx={{
            cursor: "pointer",
            borderRadius: "99px",
            fontSize: "14px",
            height: "34px",
            marginRight: "2px",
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
  );
}
