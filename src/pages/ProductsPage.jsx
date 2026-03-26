import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Box, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import PageLoader from '../components/common/PageLoader';
import { productsService } from '../services/productsService';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productData = await productsService.getProducts();
        setProducts(productData);
      } catch (loadError) {
        setError(loadError.message || 'Khong the tai danh sach san pham.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const activeProducts = useMemo(
    () => products.filter((product) => product.status === 'active').sort((first, second) => Number(second.featured) - Number(first.featured)),
    [products]
  );

  if (loading) {
    return <PageLoader />;
  }

  return (
    <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2, py: 4 }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#e91e63' }}>
          San pham cham soc nails
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Danh sach san pham duoc admin kich hoat. Tai khoan user chi xem duoc san pham dang mo ban.
        </Typography>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {activeProducts.map((product) => (
          <Grid item xs={12} sm={6} lg={4} key={product.id}>
            <Paper sx={{ overflow: 'hidden', borderRadius: 2, height: '100%' }}>
              <Box
                sx={{
                  height: 220,
                  backgroundImage: `linear-gradient(rgba(47, 28, 47, 0.18), rgba(47, 28, 47, 0.18)), url(${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />
              <Stack spacing={1.5} sx={{ p: 3 }}>
                <Stack direction="row" spacing={1} flexWrap="wrap">
                  <Chip label={product.category} color="secondary" />
                  {product.featured && <Chip label="Noi bat" color="warning" />}
                </Stack>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  {product.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', minHeight: 42 }}>
                  {product.description}
                </Typography>
                <Typography variant="body2">SKU: {product.sku}</Typography>
                <Typography variant="h6" sx={{ color: '#e91e63', fontWeight: 800 }}>
                  {product.price.toLocaleString()} VND
                </Typography>
                <Typography variant="body2">Con lai: {product.stock}</Typography>
                <Link to="/services" style={{ textDecoration: 'none' }}>
                  <Button variant="contained" color="secondary" fullWidth>
                    Xem dich vu lien quan
                  </Button>
                </Link>
              </Stack>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {activeProducts.length === 0 && <Alert severity="info">Hien chua co san pham dang mo ban.</Alert>}
    </Box>
  );
};

export default ProductsPage;
