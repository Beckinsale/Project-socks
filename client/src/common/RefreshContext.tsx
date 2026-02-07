import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from 'react';
import $api from '@/../shared/axios.instance';
import { UserType } from '@/types/auth';

interface RefreshContextType {
  cartCount: number;
  favoritesCount: number;
  refreshCart: () => void;
  refreshFavorites: () => void;
  refreshAll: () => void;
}

const RefreshContext = createContext<RefreshContextType | undefined>(undefined);

export const useRefresh = () => {
  const context = useContext(RefreshContext);
  if (!context) {
    throw new Error('useRefresh должен быть в RefreshProvider');
  }
  return context;
};

export const RefreshProvider: React.FC<{
  children: React.ReactNode;
  user: UserType | null;
}> = ({ children, user }) => {
  const [cartCount, setCartCount] = useState(0);
  const [favoritesCount, setFavoritesCount] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!user) {
      setCartCount(0);
      return;
    }
    try {
      const response = await $api.get('/orders/cart');
      if (response.data && response.data.data) {
        const count = response.data.data.reduce((acc: number, order: any) => {
          return acc + (order.customSocks?.length || 0);
        }, 0);
        setCartCount(count);
      }
    } catch (error) {
      console.error('Ошибка получения данных количества в корзине: ', error);
    }
  }, [user]);

  const refreshFavorites = useCallback(async () => {
    if (!user) {
      setFavoritesCount(0);
      return;
    }
    try {
      const response = await $api.get('/favorites');
      if (response.data && response.data.data) {
        setFavoritesCount(response.data.data.length);
      }
    } catch (error) {
      console.error('Ошибка получения данных количества в избранном: ', error);
    }
  }, [user]);

  const refreshAll = useCallback(() => {
    refreshCart();
    refreshFavorites();
  }, [refreshCart, refreshFavorites]);

  useEffect(() => {
    if (user) {
      refreshCart();
      refreshFavorites();
    } else {
      setCartCount(0);
      setFavoritesCount(0);
    }
  }, [user, refreshCart, refreshFavorites]);

  return (
    <RefreshContext.Provider
      value={{
        cartCount,
        favoritesCount,
        refreshCart,
        refreshFavorites,
        refreshAll,
      }}
    >
      {children}
    </RefreshContext.Provider>
  );
};
