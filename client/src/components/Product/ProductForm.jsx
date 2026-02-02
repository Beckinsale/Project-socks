import $api from '../../../shared/axios.instance';
import { useState } from 'react';
import {
  Stack,
  CircularProgress,
  Grid,
  FormControl,
  Button,
  TextField,
  Card,
  Box,
  FormHelperText,
  OutlinedInput,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function ProductForm({
  product = null,
  setProduct,
  setEditMode,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const isEditMode = !!product;

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const newErrors = {};

    if (!data.title || data.title.trim() === '') {
      newErrors.title = 'Название не может быть пустым';
    }
    if (!data.price || data.price.trim() === '') {
      newErrors.price = 'Цена не может быть пустой';
    }
    if (!data.stock || data.stock.trim() === '') {
      newErrors.stock = 'Остаток не может быть пустым';
    }
    if (isNaN(data.price) || data.price < 0) {
      newErrors.price = 'Цена должна быть неотрицательным числом';
    }
    if (isNaN(data.stock) || data.stock < 0) {
      newErrors.price = 'Остаток должен быть неотрицательным числом';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    try {
      let response;

      if (isEditMode) {
        response = await $api.put(`/products/${product.id}`, data);
      } else {
        response = await $api.post(`/products`, data);
      }

      if (response && response.status === 201) {
        if (setProduct) {
          setProduct(response.data.data);
        }
        if (isEditMode) {
          setEditMode(false);
        }
        if (!isEditMode) {
          navigate(-1);
          e.target.reset();
        }
      }
    } catch (error) {
      console.error('Ошибка сохранения: ', error);
    } finally {
      setIsLoading(false);
    }
  };

  const cancelHandler = () => {
    if (setEditMode) {
      setEditMode(false);
    } else {
      navigate(-1);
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
    <Stack
      component="form"
      noValidate
      alignItems="center"
      sx={{ mt: 10 }}
      onSubmit={onSubmitHandler}
    >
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
          {isEditMode && (
            <Typography variant="h5" mb={8}>
              Редактировать продукт
            </Typography>
          )}
          <Stack direction="row" alignItems="center" sx={{ gap: 2 }}>
            <Box sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}>
              Название:
            </Box>
            <Grid>
              <FormControl
                error={!!errors.title}
                sx={{ width: '40ch', position: 'relative' }}
              >
                <OutlinedInput
                  id="title"
                  name="title"
                  defaultValue={product?.title || ''}
                  placeholder="Введите название *"
                  onChange={() => setErrors((prev) => ({ ...prev, title: '' }))}
                />
                {errors.title && (
                  <FormHelperText
                    sx={{ position: 'absolute', top: '-22px', m: 0 }}
                  >
                    {errors.title}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Stack>
          <Stack direction="row" alignItems="center" sx={{ mt: 5, gap: 2 }}>
            <Box
              component="span"
              sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}
            >
              Артикул:
            </Box>
            <Grid>
              <FormControl sx={{ width: '40ch', position: 'relative' }}>
                <OutlinedInput
                  id="article"
                  name="article"
                  defaultValue={product?.article || ''}
                  placeholder="Введите артикул"
                />
              </FormControl>
            </Grid>
          </Stack>
          <Stack direction="row" alignItems="center" sx={{ mt: 5, gap: 2 }}>
            <Box
              component="span"
              sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}
            >
              Описание:
            </Box>
            <Grid>
              <FormControl sx={{ width: '40ch', position: 'relative' }}>
                <TextField
                  placeholder="Введите описание"
                  defaultValue={product?.description || ''}
                  name="description"
                  multiline
                  rows={4}
                />
              </FormControl>
            </Grid>
          </Stack>
          <Stack direction="row" alignItems="center" sx={{ mt: 5, gap: 2 }}>
            <Box
              component="span"
              sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}
            >
              Цена:
            </Box>
            <Grid>
              <FormControl
                error={!!errors.price}
                sx={{ width: '40ch', position: 'relative' }}
              >
                <OutlinedInput
                  id="price"
                  name="price"
                  defaultValue={product?.price || ''}
                  placeholder="Введите цену *"
                  onChange={() => setErrors((prev) => ({ ...prev, price: '' }))}
                />
                {errors.price && (
                  <FormHelperText
                    sx={{ position: 'absolute', top: '-22px', m: 0 }}
                  >
                    {errors.price}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Stack>
          <Stack direction="row" alignItems="center" sx={{ mt: 5, gap: 2 }}>
            <Box
              component="span"
              sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}
            >
              Ссылка на фото:
            </Box>
            <Grid>
              <FormControl sx={{ width: '40ch', position: 'relative' }}>
                <OutlinedInput
                  id="photo"
                  name="photo"
                  defaultValue={product?.photo || ''}
                  placeholder="Добавьте ссылку на фото"
                />
              </FormControl>
            </Grid>
          </Stack>
          <Stack direction="row" alignItems="center" sx={{ mt: 5, gap: 2 }}>
            <Box
              component="span"
              sx={{ width: '130px', color: 'rgba(0, 0, 0, 0.6)' }}
            >
              Остаток:
            </Box>
            <Grid>
              <FormControl
                error={!!errors.stock}
                sx={{ width: '40ch', position: 'relative' }}
              >
                <OutlinedInput
                  id="stock"
                  name="stock"
                  defaultValue={product?.stock || ''}
                  placeholder="Введите остаток *"
                  onChange={() => setErrors((prev) => ({ ...prev, stock: '' }))}
                />
                {errors.stock && (
                  <FormHelperText
                    sx={{ position: 'absolute', top: '-22px', m: 0 }}
                  >
                    {errors.stock}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>
          </Stack>
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              mt: 8,
              '@media (max-width: 799px)': { flexDirection: 'column' },
            }}
          >
            <Button
              variant="outlined"
              type="submit"
              sx={{ width: '150px', mr: 2 }}
            >
              {isEditMode ? 'Сохранить' : 'Создать'}
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={cancelHandler}
              sx={{ width: '150px' }}
            >
              Отмена
            </Button>
          </Stack>
        </Card>
      </Stack>
    </Stack>
  );
}
