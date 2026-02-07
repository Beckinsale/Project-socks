import { Stack, Typography } from '@mui/material';

function Page404() {
  return (
    <Stack direction="row" alignItems="center" sx={{justifyContent: 'center', flexGrow: 1}}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center' }}>
        Page 404
        <br />
        Такой страницы не существует
      </Typography>
    </Stack>
  );
}

export default Page404;
