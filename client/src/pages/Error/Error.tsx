import { Stack, Typography } from '@mui/material';
import { useRouteError } from 'react-router';

function ErrorPage() {
  const error: any = useRouteError();

  return (
    <Stack
      sx={{
        width: '1200px',
        '@media (max-width: 1199px)': {
          width: 'auto',
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        sx={{ justifyContent: 'center', flexGrow: 1 }}
      >
        <Typography variant="h4" component="h1" sx={{ textAlign: 'center' }}>
          Что-то пошло не так, зайдите позже
          <br />
          <br />
          Ошибка: {error.message}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default ErrorPage;
