import { ThemeProvider } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";
import { QueryClientProvider } from "@tanstack/react-query";
import theme from "../theme";
import cacheRtl from "../theme/direction";
import queryClient from "../services/queryClient";

function Providers({ children }) {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default Providers;