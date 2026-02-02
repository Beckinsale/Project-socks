import $api, { setAccessToken } from '../../../shared/axios.instance';
import { useNavigate, useOutletContext } from 'react-router-dom';
import {
  FormControl,
  Typography,
  Stack,
  Button,
  InputAdornment,
  IconButton,
  CircularProgress,
  OutlinedInput,
  FormHelperText,
  Box,
  TextField,
  MenuItem,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { useEffect } from 'react';

export default function Register() {
  const [isLoading, setIsLoading] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [roles, setRoles] = useState([]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { setUser } = useOutletContext();

  useEffect(() => {
    $api('user/roles')
      .then((response) => {
        setRoles(response.data.data);
      })
      .catch((error) => {
        console.log('Ошибка загрузки ролей: ', error);
        if (error.response && error.response.status === 404) {
          navigate('/404', { replace: true });
        }
      })
      .finally(() => setIsLoading(false));
  }, [navigate]);

  const сlickShowPasswordHandler = () => setShowPassword((prev) => !prev);

  const mouseDownPasswordHandler = (e) => {
    e.preventDefault();
  };

  const registerHandler = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const newErrors = {};

    if (!data.username || data.username.trim() === '') {
      newErrors.username = 'Имя пользователя не может быть пустым';
    }

    if (!data.email || data.email.trim() === '') {
      newErrors.email = 'Email не может быть пустым';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Некорректный формат Email';
    }

    if (!data.password || data.password.trim() === '') {
      newErrors.password = 'Пароль не может быть пустым';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    const dataResult = {
      ...data,
      role: data.role === 'Покупатель' ? 'buyer' : 'seller',
    };

    try {
      const response = await $api.post('/user/register', dataResult);
      if (response && response.status === 200) {
        setAccessToken(response.data.accessToken);
        setUser(response.data.user);
        navigate('/profile');
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      } else {
        console.log('Ошибка регистрации: ', error);
      }
    } finally {
      setIsLoading(false);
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
      alignItems="center"
      sx={{ justifyContent: 'center', width: '100%', mt: 20 }}
    >
      <Typography variant="h4">Регистрация</Typography>
      <Stack
        component="form"
        noValidate
        alignItems="center"
        sx={{ mt: '40px' }}
        onSubmit={registerHandler}
      >
        <FormControl
          error={!!errors.username}
          sx={{
            width: '35ch',
            position: 'relative',
          }}
        >
          <OutlinedInput
            id="username"
            name="username"
            placeholder="Имя пользователя *"
            onChange={() => setErrors((prev) => ({ ...prev, username: '' }))}
          />
          {errors.username && (
            <FormHelperText
              sx={{
                position: 'absolute',
                top: '-22px',
                m: 0,
              }}
            >
              {errors.username}
            </FormHelperText>
          )}
        </FormControl>
        <FormControl
          error={!!errors.email}
          sx={{
            mt: 4,
            width: '35ch',
            position: 'relative',
          }}
        >
          <OutlinedInput
            id="email"
            name="email"
            placeholder="Email *"
            onChange={() => setErrors((prev) => ({ ...prev, email: '' }))}
          />
          {errors.email && (
            <FormHelperText
              sx={{
                position: 'absolute',
                top: '-22px',
                m: 0,
              }}
            >
              {errors.email}
            </FormHelperText>
          )}
        </FormControl>
        <FormControl
          error={!!errors.password}
          sx={{
            mt: 4,
            width: '35ch',
            position: 'relative',
          }}
        >
          <OutlinedInput
            type={showPassword ? 'text' : 'password'}
            id="password"
            name="password"
            placeholder="Пароль *"
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={сlickShowPasswordHandler}
                  onMouseDown={mouseDownPasswordHandler}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            onChange={() => setErrors((prev) => ({ ...prev, password: '' }))}
          />
          {errors.password && (
            <FormHelperText
              sx={{
                position: 'absolute',
                top: '-22px',
                m: 0,
              }}
            >
              {errors.password}
            </FormHelperText>
          )}
        </FormControl>
        <FormControl
          error={!!errors.role}
          sx={{
            mt: 4,
            width: '35ch',
            position: 'relative',
          }}
        >
          <TextField
            id="role"
            name="role"
            select
            defaultValue={roles[0] === 'seller' ? 'Продавец' : 'Покупатель'}
            onChange={() => setErrors((prev) => ({ ...prev, role: '' }))}
          >
            {roles.map((role) => (
              <MenuItem
                key={role}
                value={role === 'seller' ? 'Продавец' : 'Покупатель'}
              >
                {role === 'seller' ? 'Продавец' : 'Покупатель'}
              </MenuItem>
            ))}
          </TextField>
          {errors.role && (
            <FormHelperText
              sx={{
                position: 'absolute',
                top: '-22px',
                m: 0,
              }}
            >
              {errors.role}
            </FormHelperText>
          )}
        </FormControl>
        <Button
          variant="contained"
          type="submit"
          sx={{ mt: 4, width: '150px' }}
        >
          Продолжить
        </Button>
        {errors.message && (
          <Box sx={{ mt: 5, color: 'error.main', textAlign: 'center' }}>
            {errors.message}
          </Box>
        )}
      </Stack>
    </Stack>
  );
}
