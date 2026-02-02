import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, AppBar, Typography, Stack, Button, Toolbar } from '@mui/material';
import $api, { setAccessToken } from '../../../shared/axios.instance';
import styles from './Header.module.css';
import { Storefront } from '@mui/icons-material';

export default function Header({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const logoutHandler = () => {
    $api
      .post('/user/logout')
      .then(() => {
        setUser(null);
        setAccessToken('');
        navigate('/');
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {!isHomePage ? (
          <>
            <Stack direction="row" alignItems="center">
              <Storefront sx={{ color: '#f5bf42', mr: 1 }} />
              <Box
                color="inherit"
                component={Link}
                to="/"
                sx={{
                  textDecoration: 'none',
                  '&:hover': {
                    color: 'inherit',
                  },
                }}
              >
                <Typography variant="h6" component="div">
                  Магазин
                </Typography>
              </Box>
            </Stack>
          </>
        ) : (
          <Stack direction="row" alignItems="center">
            <Storefront sx={{ color: '#f5bf42', mr: 1 }} />
            <Typography variant="h6" component="div" sx={{ cursor: 'default' }}>
              Магазин
            </Typography>
          </Stack>
        )}
        <Stack
          direction="row"
          alignItems="center"
          sx={{ height: '100%', gap: 6 }}
        >
          <Stack
            flexDirection="row"
            alignItems="center"
            component={NavLink}
            to="/"
            className={styles['menu-button']}
          >
            Главная
          </Stack>
          {!user ? (
            <>
              <Stack
                flexDirection="row"
                alignItems="center"
                component={NavLink}
                to="/login"
                className={styles['menu-button']}
              >
                Вход
              </Stack>
              <Stack
                flexDirection="row"
                alignItems="center"
                component={NavLink}
                to="/register"
                className={styles['menu-button']}
              >
                Регистрация
              </Stack>
            </>
          ) : (
            <>
              <Stack
                flexDirection="row"
                alignItems="center"
                component={NavLink}
                to="/profile"
                className={styles['menu-button']}
              >
                {user.username}
              </Stack>
              <Stack
                flexDirection="row"
                alignItems="center"
                color="inherit"
                onClick={logoutHandler}
                sx={{ fontWeight: '500', cursor: 'pointer' }}
              >
                Выйти
              </Stack>
            </>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
