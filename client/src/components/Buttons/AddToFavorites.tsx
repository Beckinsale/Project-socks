import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import $api from '../../../shared/axios.instance';
import { toast } from 'sonner';
import { useOutletContext } from 'react-router-dom';
import { UserType } from '../../types/auth';
import { useRefresh } from '@/common/RefreshContext';

interface AddToFavoritesProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  sockId?: number | null;
  isFavorite?: boolean;
  onFavoriteChange?: (isFavorite: boolean) => void;
  isBadge?: boolean;
  className?: string;
  colorId?: number;
  patternId?: number | null;
  pictureId?: number | null;
  price?: number;
  name?: string;
}

export default function AddToFavorites({
  sockId: initialSockId,
  isFavorite: externalIsFavorite,
  onFavoriteChange,
  isBadge = false,
  className,
  colorId,
  patternId,
  pictureId,
  price,
  name,
  ...props
}: AddToFavoritesProps) {
  const [isFavorite, setIsFavorite] = useState<boolean>(
    externalIsFavorite || false,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeSockId, setActiveSockId] = useState<number | null>(
    initialSockId || null,
  );
  const { user } = useOutletContext<{ user: UserType | null }>();
  const { refreshFavorites } = useRefresh();

  useEffect(() => {
    if (externalIsFavorite !== undefined) {
      setIsFavorite(externalIsFavorite);
    }
  }, [externalIsFavorite]);

  useEffect(() => {
    const checkStatus = async () => {
      if (!user) return;
      try {
        const [socksRes, favsRes] = await Promise.all([
          $api.get('/socks'),
          $api.get('/favorites'),
        ]);

        const socks = socksRes.data.data;
        const favorites = favsRes.data.data;

        let currentId = initialSockId || null;
        if (!currentId && colorId !== undefined) {
          const matchingSock = socks.find((s: any) => {
            return (
              s.colorId === colorId &&
              (s.patternId || null) === (patternId || null) &&
              (s.pictureId || null) === (pictureId || null)
            );
          });
          if (matchingSock) currentId = matchingSock.id;
        }

        setActiveSockId(currentId);

        if (currentId) {
          const isFav = favorites.some(
            (f: any) => f.customSockId === currentId,
          );
          setIsFavorite(isFav);
          onFavoriteChange?.(isFav);
        } else {
          setIsFavorite(false);
          onFavoriteChange?.(false);
        }
      } catch (error) {
        console.error('Ошибка проверки избранного:', error);
      }
    };

    checkStatus();
  }, [initialSockId, colorId, patternId, pictureId, user]);

  const toggleHandler = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error('Нужна авторизация');
      return;
    }
    try {
      let currentId = activeSockId;

      if (!currentId && colorId !== undefined) {
        const socksRes = await $api.get('/socks');
        const count = socksRes.data.data.length;

        const payload = {
          name: name || `Носок #${count + 1}`,
          price: price || 990,
          colorId,
          patternId: patternId || null,
          pictureId: pictureId || null,
          quantity: 1,
        };

        const createRes = await $api.post('/orders/cart', payload);
        const cart = createRes.data.data;
        const newSock = cart.customSocks.find((s: any) => {
          const sock = s.CustomSocks || s;
          return (
            Number(sock.colorId) === Number(colorId) &&
            (Number(sock.patternId) || null) === (Number(patternId) || null) &&
            (Number(sock.pictureId) || null) === (Number(pictureId) || null)
          );
        });
        currentId = newSock?.CustomSocks?.id || newSock?.id;
        setActiveSockId(currentId);
      }

      if (!currentId) {
        toast.error('Не удалось создать носок');
        return;
      }

      const response = await $api.post('/favorites', { id: currentId });
      const { isFavorite: newStatus, message } = response.data;

      setIsFavorite(newStatus);
      onFavoriteChange?.(newStatus);
      refreshFavorites();

      if (newStatus) {
        toast.success(message || 'Добавлено в избранное');
      } else {
        toast.info(message || 'Удалено из избранного');
      }
    } catch (error) {
      console.error('Ошибка избранного:', error);
      toast.error('Ошибка при обновлении избранного');
    } finally {
      setIsLoading(false);
    }
  };

  if (isBadge) {
    return (
      <div
        className={cn(
          'absolute top-1 right-0.5 z-20 cursor-pointer select-none transition-transform w-10 h-10',
          className,
        )}
        onClick={toggleHandler}
      >
        {isLoading ? (
          <Loader2 className="w-6 h-6 text-gray-400 animate-spin" />
        ) : (
          <div className="flex items-center justify-center flex-1 h-full">
            <Heart
              className={cn(
                'w-6 h-6',
                isFavorite ? 'text-red-500 fill-current' : 'text-gray-500',
              )}
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      className={cn(
        'flex shrink-0 h-14 w-full sm:w-14 rounded-xl border-gray-200 select-none text-slate-600 text-md transition-all',
        isFavorite &&
          'text-red-500  border-red-200 hover:bg-red-100 hover:text-red-500',
        className,
      )}
      onClick={toggleHandler}
      disabled={isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Heart
          className={cn(
            'w-5 h-5',
            isFavorite && 'fill-red-500 text-red-500 border-red-500',
          )}
        />
      )}
      <span className="ml-2 sm:hidden">
        {isFavorite ? 'В избранном' : 'В избранное'}
      </span>
    </Button>
  );
}
