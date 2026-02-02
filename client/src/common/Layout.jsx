import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import { useEffect } from 'react';
import $api, { setAccessToken } from '../../shared/axios.instance';
import { useState } from 'react';
import { Stack, CircularProgress } from '@mui/material';

export default function Layout() {
  const [user, setUser] = useState(null);
  const [isloading, setIsLoading] = useState(true);

  useEffect(() => {
    $api('/tokens/refresh')
      .then((response) => {
        if (response && response.status === 200) {
          setAccessToken(response.data.accessToken);
          setUser(response.data.user);
        }
      })
      .catch((error) => {
        console.log('error ', error);
        setAccessToken('');
        setUser(null);
      })
      .finally(() => setIsLoading(false));
  }, []);

  if (isloading) {
    return (
      <Stack alignItems="center" sx={{ margin: 'auto' }}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <Stack flexDirection="column" sx={{ width: '100%' }}>
      <Header user={user} setUser={setUser} />
      <Stack sx={{ flexGrow: 1, padding: '0 32px' }}>
        <Outlet context={{ user, setUser }} />
      </Stack>
    </Stack>
  );
}
