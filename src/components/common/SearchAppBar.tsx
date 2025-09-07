import * as React from 'react';
import { useState, useEffect } from 'react';
import { styled, alpha } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import { Avatar, Box, CircularProgress, ClickAwayListener, IconButton, List, ListItem, ListItemAvatar, ListItemText, Paper, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { SearchAwardQuery, SearchAwardQueryVariables } from '@/data-access/generated/controller-types';
import { useSearchAwardQuery } from '@/features/award/hooks/model';

const SEARCH_WIDTH = '468px';
const LOCAL_STORAGE_KEY = 'searchHistory';
const MAX_HISTORY_ITEMS = 10;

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
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchAwardQuery['awards']>([]);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const searchAwardVariables: SearchAwardQueryVariables = {
    where: {
      searchKeywords: {
        _ilike: `%${searchQuery}%`
      },
      order: {
        year: {
          _eq: searchQuery
        }
      }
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
  });
  console.log('SearchAwardData:', SearchAwardData);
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
    console.log('SearchAwardData:', SearchAwardData);
    if (searchQuery) {
      const awardsData = SearchAwardData?.awards ?? [];
      setSearchResults(awardsData);
      setShowHistory(false);
    } else {
      setSearchResults([]);
      setShowHistory(true);
    }
  }, [searchQuery]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowResults(true);
  };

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
                  <>
                    <ListItem key={result.id} sx={{ cursor: 'pointer', padding: '10px 24px', '&:hover': { bgcolor: 'rgba(0, 0, 0, 0.04)' } }}>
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
                  </>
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