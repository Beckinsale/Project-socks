import '../../index.css';
import {
  Stack,
  Box,
  Typography,
  Button,
  CircularProgress,
  Card,
  CardMedia,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import ConfirmDelete from '../../components/Alert/ConfirmDelete';
import $api from '../../../shared/axios.instance';
import ProductForm from '../../components/Product/ProductForm';

export default function ProductDetail() {
  const { user } = useOutletContext();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(null);
  const [isloading, setIsLoading] = useState(true);
  const [openConfirmDialog, setOpenConfirmDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    $api(`/products/${id}`)
      .then((response) => {
        setProduct(response.data.data);
      })
      .catch((error) => {
        console.log('Ошибка загрузки задачи: ', error);
        if (error.response && error.response.status === 404) {
          navigate('/404', { replace: true });
        }
      })
      .finally(() => setIsLoading(false));
  }, [id, navigate]);

  const deleteClickHandler = () => setOpenConfirmDialog(true);
  const cancelHandler = () => setOpenConfirmDialog(false);
  const confirmHandler = () => {
    deleteHandler(id);
    setOpenConfirmDialog(false);
  };

  const deleteHandler = async () => {
    setIsLoading(true);
    try {
      const response = await $api.delete(`/products/${id}`);

      if (response && response.status === 204) {
        if (response.status === 404) navigate('/404', { replace: true });
      }
      navigate('/profile', { replace: true });
    } catch (error) {
      console.log('Ошибка сервера при удалении задачи: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToCart = async () => {
    if (!product) {
      return;
    }

    setIsLoading(true);

    const data = {
      productId: product.id,
      quantity: 1,
    };

    try {
      const response = await $api.post(`/cart/items`, data);

      if (response && response.status === 204) {
        if (response.status === 404) navigate('/404', { replace: true });
      }

      setProduct(response.data.product);
      setQuantity(response.data.quantity);
    } catch (error) {
      console.log('Ошибка сервера при добавлении в корзину: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async () => {
    if (!product) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await $api.delete(`/cart/items/${id}`);

      if (response && response.status === 204) {
        if (response.status === 404) navigate('/404', { replace: true });
      }
      setQuantity(0);
    } catch (error) {
      console.log('Ошибка сервера при добавлении в корзину: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isloading) {
    return (
      <Stack alignItems="center" sx={{ margin: 'auto' }}>
        <CircularProgress />
      </Stack>
    );
  }

  if (!product) {
    return <Typography>Ошибка загрузки товара</Typography>;
  }

  return (
    <>
      <Typography
        variant="h2"
        component="h1"
        sx={{ mt: 10, textAlign: 'center' }}
      >
        Детальная информация
      </Typography>
      {editMode ? (
        <ProductForm
          product={product}
          setProduct={setProduct}
          setEditMode={setEditMode}
        />
      ) : (
        <>
          <Stack alignItems="center" sx={{ mt: 10 }}>
            <Stack
              alignItems="center"
              sx={{
                width: '600px',
                '@media (max-width: 799px)': {
                  width: 'auto',
                },
              }}
            >
              <Card sx={{ width: '100%', p: '40px' }}>
                {product.photo && (
                  <Card
                    sx={{
                      width: 900,
                      borderRight: '1px dashed #ccc',
                      borderRadius: 0,
                      boxShadow: 0,
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={product.photo}
                      alt={product.title}
                    />
                  </Card>
                )}
                <Stack direction="row" alignItems="flex-start" sx={{ gap: 2 }}>
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Название:
                  </Box>
                  <Typography>{product.title}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ mt: 5, gap: 2 }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Артикул:
                  </Box>
                  <Typography>{product.article}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="flex-start"
                  sx={{ mt: 3, gap: 2 }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Описание:
                  </Box>
                  <Typography>{product.description}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ mt: 5, gap: 2 }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Цена:
                  </Box>
                  <Typography>{product.price}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ mt: 5, gap: 2 }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Ссылка на фото:
                  </Box>
                  <Typography>{product.photo}</Typography>
                </Stack>
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{ mt: 5, gap: 2 }}
                >
                  <Box
                    component="span"
                    sx={{
                      width: '160px',
                      minWidth: '160px',
                      color: 'rgba(0, 0, 0, 0.6)',
                    }}
                  >
                    Остаток:
                  </Box>
                  <Typography>{product.stock}</Typography>
                </Stack>
                {user && user.id === product.sellerId && (
                  <Stack
                    direction="row"
                    alignItems="center"
                    sx={{
                      mt: 8,
                      gap: 2,
                      '@media (max-width: 799px)': {
                        flexDirection: 'column',
                      },
                    }}
                  >
                    <Button
                      variant="outlined"
                      onClick={() => setEditMode(true)}
                    >
                      Редактировать
                    </Button>
                    <Button
                      onClick={deleteClickHandler}
                      variant="outlined"
                      color="error"
                    >
                      Удалить
                    </Button>
                    <ConfirmDelete
                      open={openConfirmDialog}
                      onConfirm={confirmHandler}
                      onCancel={cancelHandler}
                      name={product.title}
                    />
                  </Stack>
                )}
                {user && user.role === 'buyer' && (
                  <>
                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{ mt: 5, gap: 2 }}
                    >
                      <Box
                        component="span"
                        sx={{
                          width: '160px',
                          minWidth: '160px',
                          color: 'rgba(0, 0, 0, 0.6)',
                        }}
                      >
                        Количество в корзине:
                      </Box>
                      <Typography sx={{ fontWeight: '600' }}>
                        {quantity || '0'}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      sx={{
                        mt: 8,
                        gap: 2,
                        '@media (max-width: 799px)': {
                          flexDirection: 'column',
                        },
                      }}
                    >
                      <Button variant="outlined" onClick={() => addToCart()}>
                        Добавить в корзину
                      </Button>
                      {quantity > 0 && (
                        <Button
                          onClick={removeFromCart}
                          variant="outlined"
                          color="error"
                        >
                          Удалить из корзины
                        </Button>
                      )}

                      <ConfirmDelete
                        open={openConfirmDialog}
                        onConfirm={confirmHandler}
                        onCancel={cancelHandler}
                        name={product.title}
                      />
                    </Stack>
                  </>
                )}
              </Card>
            </Stack>
          </Stack>
        </>
      )}
    </>
  );
}
