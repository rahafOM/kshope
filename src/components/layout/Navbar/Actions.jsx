import {Box , IconButton , Badge} from "@mui/material";

import LanguageIcon from "@mui/icons-material/Language";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
function Actions() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <IconButton>
        <LanguageIcon />
      </IconButton>

      <IconButton>
        <DarkModeIcon />
      </IconButton>

      <IconButton>
        <Badge badgeContent={0} color="primary">
          <ShoppingCartIcon />
        </Badge>
      </IconButton>

      <IconButton>
        <PersonIcon />
      </IconButton>
    </Box>
  );
}

export default Actions;