import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import { useEffect } from 'react';
import $api, { setAccessToken } from '../../shared/axios.instance';
import { useState } from 'react';
import { Stack, CircularProgress } from '@mui/material';
import { Toaster } from '@/components/ui/sonner';
import { UserType } from '../types/auth';

export default function Layout() {
  const [user, setUser] = useState<UserType | null>(null);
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
    <Stack
      flexDirection="column"
      alignItems="center"
      sx={{ width: '100%', height: '100vh', margin: '0 auto' }}
    >
      <Header user={user} setUser={setUser} />
      <Stack
        alignItems="center"
        sx={{ flexGrow: 1, padding: '0 32px', maxWidth: '1280px' }}
      >
        <Outlet context={{ user, setUser }} />
      </Stack>
      <Toaster
        duration={1500}
        visibleToasts={1}
        position="bottom-right"
      />
    </Stack>
  );
}
