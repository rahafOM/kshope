import { Box, Typography, Container, Button } from "@mui/material";

function HeroSection() {
  return (
    <Box
      sx={{
        py: {
          xs: 6,
          md: 10,
        },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            minHeight: {
              xs: 350,
              md: 500,
            },

            display: "flex",
            alignItems: "center",

            borderRadius: 4,

            px: {
              xs: 3,
              md: 8,
            },

            background: "linear-gradient(135deg, #fff4ef 0%, #f8f8f8 100%)",
          }}
        >
          <Box
            sx={{
              maxWidth: 600,
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                fontSize: {
                  xs: "2rem",
                  md: "3.5rem",
                },
              }}
            ></Typography>

            <Typography
              variant="body1"
              sx={{
                mt: 2,
                color: "text.secondary",
                fontSize: {
                  xs: "1rem",
                  md: "1.15rem",
                },
              }}
            ></Typography>

            <Button
              variant="contained"
              size="large"
              sx={{
                mt: 4,
              }}
            >
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;
