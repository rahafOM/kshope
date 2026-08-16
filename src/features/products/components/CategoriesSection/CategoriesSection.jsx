import { Box, Container, Typography } from "@mui/material";
const categories = [
  {
    id: 1,  
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1510557880182-3eecf9f0b5c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60",
  },    
    {   

    id: 2,
    name: "Fashion",
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmFzaGlvbnxlbnwwfHwwfHw%3D&auto=format&fit=crop&w=800&q=60",
    },

    {
        id: 3,
        name: "shoes",
        image: " https://images.unsplash.com/photo-1600180758895-0c1e3f8b9f4d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60",
    },
    {
        id: 4,
        name: "watches",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2F0Y2hlc3xlbnwwfHwwfHw%3D&auto=format&fit=crop&w=800&q=60"
    },
    {
        id: 5,  
        name :"home appliances",
        image: "https://images.unsplash.com/photo-1581579182215-0f1c3e4b8f1c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9tZSUyMGFwcGxpYW5jZXN8ZW58MHx8MHx8&auto=format&fit=crop&w=800&q=60"
    },
];

function CategoriesSection() {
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
                    <typography fontWeight={700} > 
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