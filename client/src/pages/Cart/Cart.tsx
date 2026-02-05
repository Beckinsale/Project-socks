import { Box, Stack, Typography, Grid, CircularProgress } from '@mui/material';
import { useEffect, useState } from 'react';
import $api from '../../../shared/axios.instance';
import { Link, useOutletContext } from 'react-router-dom';

export default function Cart() {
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
          </Grid>
          {user.role === 'buyer' && (
            <Stack sx={{ mt: 10 }}>Общая сумма корзины: {sumCart}</Stack>
          )}
        </Stack>
      )}
    </>
  );
}