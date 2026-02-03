import { Box, Stack, Typography, Grid, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import $api from '../../../shared/axios.instance';
import { Link, useOutletContext } from 'react-router-dom';
import Product from '../../components/Product/Product';

export default function Profile() {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [sumCart, setSumCart] = useState(null);
  const { user } = useOutletContext();

  useEffect(() => {
    if (user.role === 'seller') {
      $api('/user/products')
        .then((response) => {
          if (response && response.status === 200) {
            setProducts(response.data.data);
          }
        })
        .catch((err) => {
          console.error('Ошибка: ', err);
        })
        .finally(() => setIsLoading(false));
    } else {
      $api('/cart')
        .then((response) => {
          if (response && response.status === 200) {
            setProducts(response.data.data);
            setSumCart(response.data.sum);
          }
        })
        .catch((err) => {
          console.error('Ошибка: ', err);
        })
        .finally(() => setIsLoading(false));
    }
  }, [user.role]);

  const removeProductHandler = async (id) => {
    const response = await $api.delete(`/products/${id}`);

    if (response.status === 204) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const removeProductCartHandler = async (id) => {
    const response = await $api.delete(`/cart/items/${id}`);

    if (response.status === 204) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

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
        {user.role === 'seller' ? 'Мои товары' : 'Моя корзина'}
      </Typography>
      {user.role === 'seller' && (
        <Stack alignItems="center" sx={{ justifyContent: 'center', mt: 10 }}>
          <Box component={Link} to="/products/create">
            Создать товар
          </Box>
        </Stack>
      )}
      {products.length === 0 ? (
        <Box component="h3" sx={{ mt: 20, textAlign: 'center' }}>
          Товары отсутствуют.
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
                  <Product
                    product={product}
                    removeProduct={
                      user.role === 'seller'
                        ? removeProductHandler
                        : removeProductCartHandler
                    }
                  />
                </Grid>
              );
            })}
          </Grid>
          {user.role === 'buyer' && (
            <Stack sx={{ mt: 10 }}>Общая сумма корзины: {sumCart}</Stack>
          )}
        </Stack>
      )}
    </>
  );
}
