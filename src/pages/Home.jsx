import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import { FaShopify } from "react-icons/fa";

const products = [
  { id: 1, name: 'Elegant Salwar Set', price: '₹1,299', image: '/products/salwar1.png' },
  { id: 2, name: 'Designer Salwar Set', price: '₹1,499', image: '/products/salwar2.png' },
  { id: 3, name: 'Casual Salwar Set', price: '₹999', image: '/products/salwar3.png' },
];

const Home = () => {
  return (
    <Box sx={{ backgroundColor: '#fff5e1' }}>
      
      {/* Hero Section */}
      <Box sx={{ textAlign: 'center', py: 8, px: 2, mt:10 }}>
        <Typography variant="h3" sx={{ fontFamily: 'Bebas Neue', mb: 3 }}>
          Welcome to Stitch My Salwar.
          <FaShopify style={{ marginLeft: '8px' }} size={75} />
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: '#800020',
            color: '#fff5e1',
            '&:hover': { backgroundColor: '#fff5e1', color: '#800020' },
            fontSize: '1.2rem',
            mt: 5,
          }}
        >
          Shop Now
        </Button>
      </Box>

      {/* Products Section */}
      <Box sx={{ py: 8, px: 2, mt: 10 }}>
        <Typography
          variant="h4"
          sx={{ mb: 4, fontFamily: 'Bebas Neue', textAlign: 'center' }}
        >
          Our Products
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  maxWidth: 345,
                  margin: '0 auto',
                  transition: '0.3s',
                  '&:hover': { transform: 'scale(1.05)' },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                />
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    {product.name}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: '#800020', mt: 1 }}>
                    {product.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;
