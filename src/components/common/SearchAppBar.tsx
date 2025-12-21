import { SearchAwardQuery, SearchAwardQueryVariables } from "@/data-access/generated/controller-types";
import { useSearchAwardQuery } from "@/features/award/hooks/model";
import { TagList } from "@/features/post/components/TagList";
import { removeVietnameseDiacritics } from "@/utils/formatter";
import { COLOR_PRIMARY } from "@/utils/theme";
import { BProgress } from "@bprogress/core";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import CloseIcon from "@mui/icons-material/Close";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import {
  AppBar,
  Avatar,
  Box,
  CircularProgress,
  ClickAwayListener,
  Dialog,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Paper,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import InputBase from "@mui/material/InputBase";
import { alpha, styled, useTheme } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useEffect, useState } from "react";
import SearchEditIcon from "../icon/SearchEditIcon";

const SEARCH_WIDTH = "496px";
const LOCAL_STORAGE_KEY = "searchHistory";
const MAX_HISTORY_ITEMS = 10;

// const YEAR_OPTIONS = [
//   { value: '', label: 'All years' },
//   { value: '2024', label: '2024' },
//   { value: '2023', label: '2023' },
//   { value: '2022', label: '2022' },
//   { value: '2021', label: '2021' },
//   { value: '2020', label: '2020' },
// ];

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "99px",
  backgroundColor: "white",
  border: "1px solid #E0E2E5",
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    width: "none",
  },
  color: "#878FA3",
  display: "flex",
  alignItems: "center",
  paddingRight: theme.spacing(1),
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  fontSize: "14px",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
  },
}));
// const YearFilterChip = styled(Chip)(({ theme }) => ({
//   height: '28px',
//   fontSize: '12px',
//   backgroundColor: '#f5f5f5a8',
//   borderRadius: '14px',
//   marginLeft: theme.spacing(1),
//   '& .MuiChip-label': {
//     paddingLeft: theme.spacing(1),
//     paddingRight: theme.spacing(0.5),
//   },
//   '& .MuiChip-deleteIcon': {
//     fontSize: '16px',
//     marginLeft: theme.spacing(0.5),
//     marginRight: theme.spacing(0.5),
//   },
//   '&:hover': {
//     backgroundColor: '#EEEEEE',
//   },
// }));

const SearchResults = styled(Paper)(({ theme }) => ({
  position: "absolute",
  top: "100%",
  left: 0,
  zIndex: 999,
  borderRadius: "8px",
  maxHeight: "350px",
  overflow: "auto",
  marginTop: "4px",
  boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.15)",
  width: "100%",
  [theme.breakpoints.down("sm")]: {
    width: "100%",
  },
}));

const EmptyResults = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: theme.spacing(4),
  textAlign: "center",
}));
const FullScreenSearchBar = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  width: "100%",
  height: "38px",
  backgroundColor: "#F5F5F5",
  borderRadius: "20px",
  margin: "8px",
}));
interface SearchAppBarProps {
  showFullScreenSearch?: boolean;
  onCloseFullScreen?: () => void;
  openFullScreenSearch?: () => void;
  isMobileView?: boolean;
  sx?: any;
}

export default function SearchAppBar({
  showFullScreenSearch = false,
  onCloseFullScreen,
  openFullScreenSearch,
  isMobileView = false,
  sx,
}: SearchAppBarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  // const [selectedYear, setSelectedYear] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchAwardQuery["awards"]>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  // const [yearMenuAnchor, setYearMenuAnchor] = useState<null | HTMLElement>(null);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [fullScreenOpen, setFullScreenOpen] = useState(false);
  const t = useTranslations("common.search");
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const keyword = searchParams.get("q") ?? "";

  useEffect(() => {
    setSearchQuery(keyword);
  }, [keyword]);

  useEffect(() => {
    if (showFullScreenSearch) {
      setFullScreenOpen(true);
    }
  }, [showFullScreenSearch]);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      const normalizedQuery = removeVietnameseDiacritics(searchQuery);
      setDebouncedSearchQuery(normalizedQuery);
    }, 300);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [searchQuery]);

  const searchAwardVariables: SearchAwardQueryVariables = {
    where: {
      _or: [
        {
          searchKeywords: {
            _ilike: `%${debouncedSearchQuery}%`,
          },
        },
        {
          awardTags: {
            keywords: {
              _ilike: `%${debouncedSearchQuery}%`,
            },
          },
        },
      ],
    },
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
  //Load history
  useEffect(() => {
    const savedHistory = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedHistory) {
      setSearchHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Lưu history vào localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(searchHistory));
  }, [searchHistory]);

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

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowResults(true);
  };
  // const handleYearFilterClick = (event: React.MouseEvent<HTMLElement>) => {
  //   setYearMenuAnchor(event.currentTarget);
  // };

  // const handleYearSelect = (year: string) => {
  //   setSelectedYear(year);
  //   setYearMenuAnchor(null);
  // };

  // const handleRemoveYearFilter = () => {
  //   setSelectedYear('');
  // };

  const updateSearchQueryToUrl = (value: string) => {
    if (!pathname.startsWith("/search-detail")) return;

    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  const handleSearchSubmit = () => {
    const value = searchQuery.trim();
    // if (!value) return;

    updateSearchQueryToUrl(value);

    if (!searchHistory.includes(value)) {
      setSearchHistory([value, ...searchHistory.slice(0, MAX_HISTORY_ITEMS - 1)]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearchSubmit();
    }
  };

  const handleHistoryItemClick = (item: string) => {
    setSearchQuery(item);
    setShowResults(true);
  };

  const handleRemoveHistoryItem = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const newHistory = searchHistory.filter((historyItem) => historyItem !== item);
    setSearchHistory(newHistory);
  };

  const handleClearAllHistory = () => {
    setSearchHistory([]);
  };

  const handleClickAway = () => {
    setShowResults(false);
  };
  const handleCloseFullScreen = () => {
    setFullScreenOpen(false);
    if (onCloseFullScreen) {
      onCloseFullScreen();
    }
  };

  // const getSelectedYearLabel = () => {
  //   const yearOption = YEAR_OPTIONS.find(option => option.value === selectedYear);
  //   return yearOption ? yearOption.label : 'All years';
  // };
  if (isMobileView) {
    return (
      <>
        {fullScreenOpen && (
          <Dialog
            fullScreen
            open={true}
            onClose={handleCloseFullScreen}
            PaperProps={{
              style: {
                backgroundColor: "#FFFFFF",
              },
            }}
            sx={{
              "& .MuiDialog-paper": {
                backgroundColor: "#fff",
                borderRadius: "0px !important",
              },
            }}
          >
            <AppBar
              position="static"
              color="transparent"
              elevation={0}
              sx={{
                borderBottom: "1px solid #E0E2E5",
                backgroundColor: "#ffffff",
              }}
            >
              <Toolbar sx={{ padding: "0px", display: "flex", alignItems: "center" }}>
                <Box sx={{ display: "flex", alignItems: "center", width: "100%", px: 1 }}>
                  <IconButton edge="start" color="inherit" onClick={handleCloseFullScreen} sx={{ mr: 0.5, ml: 0.5 }}>
                    <ArrowBackIosIcon sx={{ fontSize: "18px" }} />
                  </IconButton>
                  <FullScreenSearchBar>
                    <SearchEditIcon sx={{ color: "#878FA3", ml: 1, fontSize: "20px" }} />
                    <InputBase
                      autoFocus
                      placeholder={t("placeholder")}
                      value={searchQuery}
                      onChange={handleSearch}
                      onKeyUp={handleKeyPress}
                      fullWidth
                      sx={{
                        ml: 0.5,
                        fontSize: "14px",
                        "& .MuiInputBase-input": {
                          padding: "8px 0",
                        },
                      }}
                    />
                    {searchQuery && (
                      <IconButton size="small" onClick={() => setSearchQuery("")} sx={{ p: 0.5, mr: 0.5 }}>
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}
                  </FullScreenSearchBar>
                </Box>
              </Toolbar>
            </AppBar>

            <Box sx={{ mt: 1, px: 2 }}>
              {loading && searchQuery && (
                <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                  <CircularProgress size={24} />
                </Box>
              )}
              {!loading && showHistory && searchHistory.length > 0 ? (
                <>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", py: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                      {t("recent")}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ cursor: "pointer", fontSize: "12px", color: "#DE2C00" }}
                      onClick={handleClearAllHistory}
                    >
                      {t("clearall")}
                    </Typography>
                  </Box>
                  <List sx={{ width: "100%", bgcolor: "background.paper", padding: 0 }}>
                    {searchHistory.map((item, index) => (
                      <ListItem
                        key={index}
                        sx={{
                          cursor: "pointer",
                          py: 0.75,
                          "&:hover": { bgcolor: "rgba(0, 0, 0, 0.04)" },
                        }}
                        onClick={() => handleHistoryItemClick(item)}
                        secondaryAction={
                          <IconButton edge="end" size="small" onClick={(e) => handleRemoveHistoryItem(e, item)}>
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        }
                      >
                        <SearchEditIcon fontSize="small" sx={{ mr: 2, color: "text.secondary", opacity: 0.6 }} />
                        <ListItemText primary={item} />
                      </ListItem>
                    ))}
                  </List>
                </>
              ) : !loading && searchResults.length > 0 ? (
                <List sx={{ width: "100%", bgcolor: "background.paper", padding: 0 }}>
                  {searchResults.map((result) => (
                    <React.Fragment key={result.id}>
                      <ListItem
                        sx={{ cursor: "pointer", py: 1.5, "&:hover": { bgcolor: "rgba(0, 0, 0, 0.04)" } }}
                        onClick={() => {
                          BProgress.start();
                          router.push(`/award/${result.id}`);
                          handleSearchSubmit();
                          handleCloseFullScreen();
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
                              {result.receiverName} · {result.order?.year || "N/A"}
                            </Typography>
                          }
                        />
                      </ListItem>
                      <Box sx={{ height: "1px", bgcolor: "divider" }} />
                    </React.Fragment>
                  ))}
                </List>
              ) : (
                !loading && (
                  <EmptyResults>
                    <img src="/icons/no_search.svg" alt="No search results" width={180} height={180} />
                    <Typography color="text.secondary" style={{ fontWeight: "400", fontSize: "14px" }}>
                      {searchQuery ? (
                        <>
                          {t("no_result_above")}
                          <br />
                          {t("no_result_below")}
                        </>
                      ) : (
                        t("no_history")
                      )}
                    </Typography>
                  </EmptyResults>
                )
              )}
            </Box>
          </Dialog>
        )}
      </>
    );
  }

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box position="relative" sx={{ display: "flex", justifyContent: "center", width: "100%" }}>
        <Search>
          <SearchIconWrapper>
            <SearchEditIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder={t("placeholder")}
            inputProps={{ "aria-label": "search" }}
            value={searchQuery}
            onChange={handleSearch}
            onKeyUp={handleKeyPress}
            onFocus={() => setShowResults(true)}
          />

          {searchResults.length > 0 && !pathname.startsWith("/search-detail") && (
            <Box
              onClick={() => {
                setShowResults(false);
                BProgress.start();
                router.push(`/search-detail/all?q=${encodeURIComponent(searchQuery)}`);
              }}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 25,
                height: 25,
                borderRadius: "100%",
                backgroundColor: COLOR_PRIMARY,
                color: "#fff",
                cursor: "pointer",
                ml: 1,
              }}
            >
              <NavigateNextIcon fontSize="small" />
            </Box>
          )}

          {/* Year Filter Chip */}
          {/* {selectedYear ? (
            <YearFilterChip
              label={getSelectedYearLabel()}
              deleteIcon={<CloseIcon />}
              onDelete={handleRemoveYearFilter}
              onClick={handleYearFilterClick}
            />
          ) : (
            <YearFilterChip
              label="Year"
              deleteIcon={<KeyboardArrowDownIcon />}
              onDelete={handleYearFilterClick}
              onClick={handleYearFilterClick}
            />
          )} */}

          {/* Year Menu */}
          {/* <Menu
            anchorEl={yearMenuAnchor}
            open={Boolean(yearMenuAnchor)}
            onClose={() => setYearMenuAnchor(null)}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            {YEAR_OPTIONS.map((option) => (
              <MenuItem
                key={option.value}
                onClick={() => handleYearSelect(option.value)}
                selected={selectedYear === option.value}
              >
                {option.label}
              </MenuItem>
            ))}
          </Menu> */}
        </Search>
        {showResults && !pathname.startsWith("/search-detail") && (
          <SearchResults>
            {loading && searchQuery && (
              <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}
            {!loading && showHistory && searchHistory.length > 0 ? (
              <>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", px: 2, py: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                    Recent
                  </Typography>
                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{ cursor: "pointer", fontSize: "12px", color: "#DE2C00" }}
                    onClick={handleClearAllHistory}
                  >
                    Clear all
                  </Typography>
                </Box>
                <List sx={{ width: "100%", bgcolor: "background.paper", padding: 0 }}>
                  {searchHistory.map((item, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        cursor: "pointer",
                        py: 0.75,
                        px: 2,
                        "&:hover": { bgcolor: "rgba(0, 0, 0, 0.04)" },
                      }}
                      onClick={() => handleHistoryItemClick(item)}
                      secondaryAction={
                        <IconButton edge="end" size="small" onClick={(e) => handleRemoveHistoryItem(e, item)}>
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      }
                    >
                      <SearchEditIcon fontSize="small" sx={{ mr: 2, color: "text.secondary", opacity: 0.6 }} />
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </>
            ) : !loading && searchResults.length > 0 ? (
              <List sx={{ width: "100%", bgcolor: "background.paper", padding: 0 }}>
                {searchResults.map((result) => (
                  <React.Fragment key={result.id}>
                    <ListItem
                      sx={{ cursor: "pointer", padding: "10px 24px", "&:hover": { bgcolor: "rgba(0, 0, 0, 0.04)" } }}
                      onClick={() => {
                        BProgress.start();
                        router.push(`/award/${result.id}`);
                        handleSearchSubmit();
                        setShowResults(false);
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
                              <TagList tags={result.awardTags || []} align="left"></TagList>
                            </Box>
                          </Typography>
                        }
                      />
                    </ListItem>
                    <Box sx={{ height: "1px", bgcolor: "divider", mx: "24px" }} />
                  </React.Fragment>
                ))}
              </List>
            ) : (
              !loading && (
                <EmptyResults>
                  <img src="/icons/no_search.svg" alt="No search results" width={200} height={200} />
                  <Typography color="text.secondary" style={{ fontWeight: "400", fontSize: "14px" }}>
                    {searchQuery ? (
                      <>
                        {t("no_result_above")}
                        <br />
                        {t("no_result_below")}
                      </>
                    ) : (
                      t("no_history")
                    )}
                  </Typography>
                </EmptyResults>
              )
            )}
          </SearchResults>
        )}
      </Box>
    </ClickAwayListener>
  );
}
