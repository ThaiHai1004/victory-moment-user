"use client";

import { Chip } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { useState } from "react";

import "./styles.css";
import { FilterContainer } from "../components.style";

// const FilterContainer = styled("div")(({ theme }) => ({
//   display: "flex",
//   gap: 6,
//   [theme.breakpoints.down("sm")]: {
//     display: "flex",
//     gap: 8,
//     overflowX: "auto",
//     overflow: "auto",
//   },
// }));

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
          variant="outlined"
          onClick={() => {
            setActive(item.id);
          }}
          sx={{
            cursor: "pointer",
            borderRadius: "12px",
            span: {
              padding: "0px 11px",
            },
            ...(active === item.id && {
              color: "#BB2649",
              backgroundColor: "#E61D571A",
              fontWeight: 600,
              border: "1px solid #BB2649",
            }),
            "&:hover": { color: "#BB2649", backgroundColor: "#E61D571A", fontWeight: 600, border: "1px solid #BB2649" },
          }}
        />
      ))}
    </FilterContainer>
  );
}
