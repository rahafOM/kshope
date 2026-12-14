import {
  Box,
  Container,
  Typography,
  CircularProgress,
} from "@mui/material";

import useCategories from "../../hooks/useCategories";

function CategoriesSection() {
  const {
    data: categories,
    isLoading,
    isError,
  } = useCategories();

  if (isLoading) {
    return (
      <Box
        sx={{
          py: 8,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ py: 8 }}>
        <Container maxWidth="xl">
          <Typography color="error">
            حدث خطأ أثناء تحميل الأقسام
          </Typography>
        </Container>
      </Box>
    );
  }

  return (
    <Box  sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>
          Categories
        </Typography>   
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",       
            },
            gap: 2,
          }}
        >
            {categories.map((category) => (
                <Box
                    key={category.id}
                    sx={{
                        minHeight: 130,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
                        backgroundImage: "background.paper",
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundSize: "cover",
                        cursor: "pointer",
                        transition: "0.2s",
                        "&:hover": {
                            transform: "translateY(-4px)",  
                            boxShadow: 3,
                        },
                    }}
                >
                    <typography fontWeight={600} > 
                        {category.name}
                     </typography>
                </Box>
            ))}
        </Box>          
        </Container>
    </Box>
    );
}

export default CategoriesSection;