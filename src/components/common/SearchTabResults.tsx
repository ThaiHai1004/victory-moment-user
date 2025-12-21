"use client";

import Loading from "@/components/common/Loading";
import SearchAppBar from "@/components/common/SearchAppBar";
import ArrowBackIcon from "@/components/icon/ArrowBackIcon";
import { SearchAwardQuery, SearchAwardQueryVariables } from "@/data-access/generated/controller-types";
import { useSearchAwardQuery } from "@/features/award/hooks/model";
import { TagList } from "@/features/post/components/TagList";
import { removeVietnameseDiacritics } from "@/utils/formatter";
import { COLOR_PRIMARY } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import {
  Avatar,
  Box,
  Container,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  styled,
  Tab,
  Tabs,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const TAB_KEYS = ["all", "name", "tag"] as const;
type TabKey = (typeof TAB_KEYS)[number];

const StyledTab = styled(Tab)({
  textTransform: "none",
  minWidth: 0,
  fontWeight: 500,
  fontSize: "15px",
  color: "#999",
  padding: "12px 24px",
  "&.Mui-selected": {
    color: "#000",
    fontWeight: 600,
  },
});

const StyledTabs = styled(Tabs)({
  borderBottom: "1px solid #E0E2E5",
  "& .MuiTabs-indicator": {
    backgroundColor: COLOR_PRIMARY,
    height: "3px",
  },
});

const TagChip = styled("span")({
  display: "inline-block",
  padding: "4px 10px",
  borderRadius: "4px",
  fontSize: "13px",
  color: "#999",
  marginRight: "8px",
  marginTop: "6px",
});

const MoreTagsChip = styled("span")({
  display: "inline-block",
  padding: "4px 10px",
  backgroundColor: "#f5f5f5",
  borderRadius: "12px",
  fontSize: "13px",
  color: "#666",
  marginRight: "8px",
  marginTop: "6px",
});

const EmptyResults = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(4),
  textAlign: "center",
}));

const SearchTabResults = () => {
  const router = useRouter();
  const params = useParams<{ activeTab: TabKey }>();
  const searchParams = useSearchParams();

  const keyword = searchParams.get("q") ?? "";
  const tabFromUrl = params.activeTab ?? "all";
  const t = useTranslations("common.search");
  const initialTabIndex = TAB_KEYS.indexOf(tabFromUrl);
  const [activeTab, setActiveTab] = useState(initialTabIndex === -1 ? 0 : initialTabIndex);
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchAwardQuery["awards"]>([]);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const hasSearched = debouncedSearchQuery.length > 0;
  const buildSearchWhere = (activeTab: string, keyword: string) => {
    const ilikeValue = `%${keyword}%`;

    switch (activeTab) {
      case "all":
        return {
          _or: [
            {
              searchKeywords: {
                _ilike: ilikeValue,
              },
            },
            {
              awardTags: {
                keywords: {
                  _ilike: ilikeValue,
                },
              },
            },
          ],
        };

      case "tag":
        return {
          awardTags: {
            keywords: {
              _ilike: ilikeValue,
            },
          },
        };

      case "name":
      default:
        return {
          searchKeywords: {
            _ilike: ilikeValue,
          },
        };
    }
  };

  const searchAwardVariables: SearchAwardQueryVariables = {
    where: buildSearchWhere(tabFromUrl, debouncedSearchQuery),
    orderBy: [
      {
        createdAt: "desc",
      },
    ],
    limit: 20,
    offset: 0,
  };

  const {
    data: SearchAwardData,
    loading,
    error,
  } = useSearchAwardQuery({
    variables: searchAwardVariables,
    fetchPolicy: "cache-and-network",
    skip: !debouncedSearchQuery,
  });

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const normalizedQuery = removeVietnameseDiacritics(keyword.trim());
      setDebouncedSearchQuery(normalizedQuery);
    }, 300);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [keyword]);

  useEffect(() => {
    if (debouncedSearchQuery) {
      const awardsData = SearchAwardData?.awards ?? [];
      setSearchResults(awardsData);
      setShowHistory(false);
    } else {
      setSearchResults([]);
      setShowHistory(true);
    }
  }, [debouncedSearchQuery, SearchAwardData]);

  useEffect(() => {
    const index = TAB_KEYS.indexOf(tabFromUrl);
    if (index !== -1 && index !== activeTab) {
      setActiveTab(index);
    }
  }, [tabFromUrl]);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
    const tabKey = TAB_KEYS[newValue];

    router.push(`/search-detail/${tabKey}?q=${encodeURIComponent(keyword)}`);
  };

  const renderTags = (tags: string[]) => {
    const visibleTags = tags.slice(0, 4);
    const remainingCount = tags.length - 4;

    return (
      <Box>
        {visibleTags.map((tag, index) => (
          <TagChip key={index}>{tag}</TagChip>
        ))}
        {remainingCount > 0 && <MoreTagsChip>+{remainingCount}</MoreTagsChip>}
      </Box>
    );
  };

  const isMobile = useMediaQuery((theme: any) => theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        width: {
          xs: "100%",
          sm: "100%",
          md: "40%",
        },
        marginLeft: "auto",
        marginRight: "auto",
        padding: {
          xs: 0,
          md: "16px 0px",
        },
      }}
    >
      {isMobile && (
        <Box
          sx={{
            padding: "12px 16px",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <ArrowBackIcon
            sx={{ flexShrink: 0 }}
            onClick={() => {
              BProgress.start();
              router.push("/");
            }}
          />

          <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <Box sx={{ width: "100%", maxWidth: 420 }}>
              <SearchAppBar />
            </Box>
          </Box>
        </Box>
      )}
      <Box
        sx={{
          backgroundColor: "white",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <Container>
          <StyledTabs value={activeTab} onChange={handleTabChange}>
            <StyledTab label={t("tab_all")} sx={{ color: "#1B2A33", width: "33%" }} />
            <StyledTab label={t("tab_name")} sx={{ color: "#1B2A33", width: "33%" }} />
            <StyledTab label={t("tab_tag")} sx={{ color: "#1B2A33", width: "33.9%" }} />
          </StyledTabs>
        </Container>
      </Box>

      {hasSearched && loading && searchResults.length === 0 && (
        <Box
          sx={{
            minHeight: "60vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Loading />
        </Box>
      )}

      {hasSearched && !loading && searchResults.length === 0 && (
        <EmptyResults>
          <img src="/icons/no_search.svg" alt="No search results" width={200} height={200} />
          <Typography color="text.secondary" style={{ fontWeight: "400", fontSize: "14px" }}>
            <>
              {t("no_result_above")}
              <br />
              {t("no_result_below")}
            </>
          </Typography>
        </EmptyResults>
      )}

      {searchResults.length > 0 && (
        <Container>
          <Box>
            {searchResults.length > 0 ? (
              <List sx={{ paddingTop: "20px" }}>
                {searchResults.map((result, index) => (
                  <React.Fragment key={result.id}>
                    <ListItem
                      sx={{ cursor: "pointer", "&:hover": { bgcolor: "rgba(0, 0, 0, 0.04)", borderRadius: "10px" } }}
                      onClick={() => {
                        BProgress.start();
                        router.push(`/award/${result.id}`);
                        // handleSearchSubmit();
                        // setShowResults(false);
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar
                          src={result?.imageUrl || "/icons/award-logo.svg"}
                          alt="Trophy"
                          sx={{
                            backgroundColor: "#F8F4DE",
                            border: "1px solid #E8D064",
                          }}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={result.name}
                        secondary={
                          <Typography variant="body2" color="text.secondary" component="span">
                            {result.receiverName} · {result.order?.year}
                            <Box>
                              <TagList tags={result.awardTags || []} align="left" onlyView={true}></TagList>
                            </Box>
                          </Typography>
                        }
                      />
                      <IconButton edge="end" disableRipple>
                        <NavigateNextIcon
                          fontSize="medium"
                          sx={{
                            color: "#999",
                            transition: "color 0.2s",
                            ".MuiListItem-root:hover &": {
                              color: COLOR_PRIMARY,
                            },
                          }}
                        />
                      </IconButton>
                    </ListItem>
                    {index < searchResults.length - 1 && (
                      <Box
                        sx={{
                          height: "1px",
                          bgcolor: "divider",
                          mx: 0.5,
                        }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </List>
            ) : (
              <EmptyResults>
                <img src="/icons/no_search.svg" alt="No search results" width={200} height={200} />
                <Typography color="text.secondary" style={{ fontWeight: "400", fontSize: "14px" }}>
                  <>
                    {t("no_result_above")}
                    <br />
                    {t("no_result_below")}
                  </>
                </Typography>
              </EmptyResults>
            )}
          </Box>
        </Container>
      )}
    </Box>
  );
};

export default SearchTabResults;
