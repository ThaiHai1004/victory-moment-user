import * as React from 'react';
import { useState, useEffect } from 'react';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import { Avatar, Box, Chip, CircularProgress, ClickAwayListener, IconButton, List, ListItem, ListItemAvatar, ListItemText, Menu, MenuItem, Paper, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CloseIcon from '@mui/icons-material/Close';
import { SearchAwardQuery, SearchAwardQueryVariables } from '@/data-access/generated/controller-types';
import { useSearchAwardQuery } from '@/features/award/hooks/model';
import { useRouter } from 'next/navigation';


const SEARCH_WIDTH = '496px';
const LOCAL_STORAGE_KEY = 'searchHistory';
const MAX_HISTORY_ITEMS = 10;

// const YEAR_OPTIONS = [
//   { value: '', label: 'All years' },
//   { value: '2024', label: '2024' },
//   { value: '2023', label: '2023' },
//   { value: '2022', label: '2022' },
//   { value: '2021', label: '2021' },
//   { value: '2020', label: '2020' },
// ];

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: "99px",
  backgroundColor: "white",
  border: "1px solid #E0E2E5",
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  width: SEARCH_WIDTH,
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
  color: "#878FA3",
  display: 'flex',
  alignItems: 'center',
  paddingRight: theme.spacing(1),
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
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
  position: 'absolute',
  top: '100%',
  left: 0,
  zIndex: 999,
  borderRadius: '8px',
  maxHeight: '350px',
  overflow: 'auto',
  marginTop: '4px',
  boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.15)',
  width: SEARCH_WIDTH,
  [theme.breakpoints.down('sm')]: {
    width: '100%',
  },
}));

const EmptyResults = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: theme.spacing(4),
  textAlign: 'center',
}));


export default function SearchAppBar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  // const [selectedYear, setSelectedYear] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchAwardQuery['awards']>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  // const [yearMenuAnchor, setYearMenuAnchor] = useState<null | HTMLElement>(null);
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [searchQuery]);


  const searchAwardVariables: SearchAwardQueryVariables = {
    where: {
      searchKeywords: {
        _ilike: `%${debouncedSearchQuery}%`
      },
    },
    orderBy: [
      {
        createdAt: "desc"
      }
    ],
    limit: 20,
    offset: 0
  };

  const { data: SearchAwardData, loading, error } = useSearchAwardQuery({
    variables: searchAwardVariables,
    fetchPolicy: "cache-and-network",
    skip: !debouncedSearchQuery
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

  const handleSearchSubmit = () => {
    if (searchQuery.trim() === '') return;

    if (!searchHistory.includes(searchQuery)) {
      const newHistory = [searchQuery, ...searchHistory.slice(0, MAX_HISTORY_ITEMS - 1)];
      setSearchHistory(newHistory);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  const handleHistoryItemClick = (item: string) => {
    setSearchQuery(item);
    setShowResults(true);
  };

  const handleRemoveHistoryItem = (e: React.MouseEvent, item: string) => {
    e.stopPropagation();
    const newHistory = searchHistory.filter(historyItem => historyItem !== item);
    setSearchHistory(newHistory);
  };

  const handleClearAllHistory = () => {
    setSearchHistory([]);
  };

  const handleClickAway = () => {
    setShowResults(false);
  };

  // const getSelectedYearLabel = () => {
  //   const yearOption = YEAR_OPTIONS.find(option => option.value === selectedYear);
  //   return yearOption ? yearOption.label : 'All years';
  // };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box position="relative" sx={{ display: 'flex', justifyContent: 'center' }}>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search awards by name, year or recipient"
            inputProps={{ 'aria-label': 'search' }}
            value={searchQuery}
            onChange={handleSearch}
            onKeyUp={handleKeyPress}
            onFocus={() => setShowResults(true)}
          />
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
        {showResults && (
          <SearchResults>
            {loading && searchQuery && (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}
            {!loading && showHistory && searchHistory.length > 0 ? (
              <>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 2, py: 1 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>Recent</Typography>
                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{ cursor: 'pointer', fontSize: '12px' }}
                    onClick={handleClearAllHistory}
                  >
                    Clear all
                  </Typography>
                </Box>
                <List sx={{ width: '100%', bgcolor: 'background.paper', padding: 0 }}>
                  {searchHistory.map((item, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        cursor: 'pointer',
                        py: 0.75,
                        px: 2,
                        '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.04)' }
                      }}
                      onClick={() => handleHistoryItemClick(item)}
                      secondaryAction={
                        <IconButton edge="end" size="small" onClick={(e) => handleRemoveHistoryItem(e, item)}>
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      }
                    >
                      <SearchIcon fontSize="small" sx={{ mr: 2, color: 'text.secondary', opacity: 0.6 }} />
                      <ListItemText primary={item} />
                    </ListItem>
                  ))}
                </List>
              </>
            ) : !loading && searchResults.length > 0 ? (
              <List sx={{ width: '100%', bgcolor: 'background.paper', padding: 0 }}>
                {searchResults.map((result) => (
                  <React.Fragment key={result.id}>
                    <ListItem sx={{ cursor: 'pointer', padding: '10px 24px', '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.04)' } }} onClick={() => {
                      router.push(`/corner/${result.id}`);
                      handleSearchSubmit();
                      setShowResults(false);
                    }}>
                      <ListItemAvatar>
                        <Avatar
                          src={result?.imageUrl || '/icons/award-logo.svg'}
                          alt="Trophy"
                          sx={{
                            backgroundColor: '#F8F4DE',
                            border: '1px solid #E8D064',
                          }}
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={result.name}
                        secondary={
                          <Typography variant="body2" color="text.secondary" component="span">
                            {result.receiverName} · {result.order.year}
                          </Typography>
                        }
                      />
                    </ListItem>
                    <Box sx={{ height: '1px', bgcolor: 'divider', mx: '24px' }} />
                  </React.Fragment>
                ))}
              </List>
            ) : !loading && (
              <EmptyResults>
                <img
                  src="/icons/no_search.svg"
                  alt="No search results"
                  width={200}
                  height={200}
                />
                <Typography color="text.secondary" style={{ fontWeight: '400', fontSize: '14px' }}>
                  {searchQuery
                    ? <>No results. Try a different name, year,<br />or recipient</>
                    : "No search history yet"
                  }
                </Typography>
              </EmptyResults>
            )}
          </SearchResults>
        )}
      </Box>
    </ClickAwayListener>
  );
}