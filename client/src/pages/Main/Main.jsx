import { Box, Stack, Typography, Grid, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import $api from '../../../shared/axios.instance';
import { Link } from 'react-router-dom';
import Product from '../../components/Product/Product';

export default function Main() {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    $api('/products')
      .then((response) => {
        if (response && response.status === 200) {
          setProducts(response.data.data);
        }
      })
      .catch((err) => {
        console.error('Ошибка: ', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <Stack alignItems="center" sx={{ margin: 'auto' }}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <>
      <Typography
        variant="h2"
        component="h1"
        sx={{ mt: 10, textAlign: 'center' }}
      >
        Добро пожаловать в Магазин!
      </Typography>
      {products.length === 0 ? (
        <Box component="h3" sx={{ mt: 10, textAlign: 'center' }}>
          Товары отсутствуют
        </Box>
      ) : (
        <Stack flexDirection="column" sx={{ mt: 10 }}>
          <Grid
            container
            columns={12}
            spacing={6}
            sx={{
              justifyContent: 'flex-start',
              alignItems: 'flex-end',
              width: '100%',
            }}
          >
            {products.map((product) => {
              return (
                <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Product product={product} />
                </Grid>
              );
            })}
          </Grid>
        </Stack>
      )}
    </>
  );
}
