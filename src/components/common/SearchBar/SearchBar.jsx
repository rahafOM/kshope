
import {InputAdornment , TextField} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

function SearchBar() {
  return (
    <TextField
      placeholder="Search..."
      size="small"
      fullWidth
      inputprops={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        )
      }}
    />
  );
}

export default SearchBar;