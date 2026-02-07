import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import { useEffect } from 'react';
import $api, { setAccessToken } from '../../shared/axios.instance';
import { useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { UserType } from '../types/auth';
import Footer from '@/components/Footer/Footer';
import { RefreshProvider } from './RefreshContext';
import { Loader2 } from 'lucide-react';

export default function Layout() {
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <RefreshProvider user={user}>
      <div className="flex flex-col items-center w-full h-screen mx-auto">
        <Header user={user} setUser={setUser} />
        <div className="container flex justify-center w-full px-4 mx-auto max-w-7xl grow md:px-14">
          <Outlet context={{ user, setUser }} />
        </div>
        <Toaster duration={1500} visibleToasts={1} position="bottom-right" />
        <Footer />
      </div>
    </RefreshProvider>
  );
}
