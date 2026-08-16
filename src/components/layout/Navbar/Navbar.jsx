import { AppBar, Toolbar, Container, Box } from "@mui/material";

import Logo from "./Logo";
import Navigation from "./Navigation";
import Actions from "./Actions";
import SearchBar from "../../common/SearchBar/SearchBar";

function Navbar() {
  return (
    <AppBar position="sticky" elevation={0} color="transparent">
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 80,
            gap: 3,

            flexWrap: {
              xs: "wrap",
              md: "nowrap",
            },
          }}
        >
          <Logo />

          <Navigation />

          <Box
            sx={{
              flex: 1,
              maxWidth: 400,
            }}
          >
            <SearchBar />
          </Box>

          <Actions />
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
