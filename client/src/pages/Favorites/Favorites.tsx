import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { Heart, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance.ts';
import { UserType } from '../../types/auth.ts';
import Sock from '../../components/customSock/Sock.tsx';
import { FavoritesType } from '../../types/sock.ts';
import AddToCartButton from '@/components/Buttons/AddToCart.tsx';
import AddToFavorites from '@/components/Buttons/AddToFavorites.tsx';
import Share from '@/components/Buttons/Share.tsx';

export default function Favorites() {
  const { user } = useOutletContext<{ user: UserType | null }>();
  const [favorites, setFavorites] = useState<FavoritesType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [removedIds, setRemovedIds] = useState<number[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadFavorites = async () => {
      if (!user) {
        navigate('/404', { replace: true });
      }

      try {
        const response = await $api.get('/favorites');
        setFavorites(response.data.data);
      } catch (error) {
        console.error('Ошибка загрузки избранного:', error);
        toast.error('Не удалось загрузить избранное');
      } finally {
        setIsLoading(false);
      }
    };
    loadFavorites();
  }, []);

  const toggleFavorite = async (customSockId: number) => {
    const isFavorite = !removedIds.includes(customSockId);

    try {
      if (isFavorite) {
        await $api.delete(`/favorites/${customSockId}`);
        setRemovedIds((prev) => [...prev, customSockId]);
        toast.success('Удалено из избранного');
      } else {
        await $api.post('/favorites', { id: customSockId });
        setRemovedIds((prev) => prev.filter((id) => id !== customSockId));
        toast.success('Добавлено в избранное');
      }
    } catch (error) {
      console.error('Ошибка обновления избранного:', error);
      toast.error('Не удалось обновить избранное');
    }
  };

  if (!user) {
    return (
      <div className="p-10 text-center">
        <h2 className="mb-4 text-2xl font-bold">Необходима авторизация</h2>
        <p className="text-gray-600">
          Войдите в систему чтобы просмотреть избранное
        </p>
      </div>
    );
  }

  if (isLoading || !favorites) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="p-10 text-center">
        <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300" />
        <h2 className="mb-2 text-2xl font-bold">Избранное пусто</h2>
        <p className="text-gray-600">
          Добавляйте понравившиеся носки в избранное
        </p>
      </div>
    );
  }

  return (
    <div className="w-full py-10">
      <div className="flex items-end gap-3 mb-8">
        <h1 className="text-3xl font-bold md:text-4xl text-slate-900">
          Избранное
        </h1>
        {favorites.length - removedIds.length > 0 && (
          <p className="flex items-center justify-center w-6 h-6 mb-0.5 bg-gray-100 rounded-full cursor-default text-slate-500">
            {favorites.length - removedIds.length}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {favorites.map((favorite) => (
          <div
            key={favorite.id}
            className="relative flex flex-col overflow-hidden transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md"
          >
            <Share sockId={favorite.customSockId} isBadge={true} />
            <AddToFavorites
              isFavorite={!removedIds.includes(favorite.customSockId)}
              favoriteHandler={() => toggleFavorite(favorite.customSockId)}
              isBadge={true}
            />
            <Link to={`/create/${favorite.customSockId}`}>
              <div className="relative flex items-center justify-center h-64 p-6 bg-gray-50">
                <div className="w-55 h-55">
                  <Sock
                    color={favorite.customSock.color?.code}
                    pattern={favorite.customSock.pattern?.filename || null}
                    image={favorite.customSock.picture?.filename || null}
                  />
                </div>
              </div>
            </Link>
            <div className="flex flex-col p-6 grow">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-lg font-semibold text-slate-800 line-clamp-2">
                  <Link
                    className="transition-colors hover:text-indigo-600"
                    to={`/create/${favorite.customSockId}`}
                  >
                    {favorite.customSock.name}
                  </Link>
                </h3>
              </div>
              <div className="flex items-start justify-between mb-4">
                <p className="text-xl font-bold text-indigo-600">
                  {favorite.customSock.price}&nbsp;₽
                </p>
              </div>
              <div className="mb-4 space-y-2 grow">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-slate-500">Цвет:</span>
                  <div
                    className="w-5 h-5 border rounded-full shrink-0"
                    style={{ backgroundColor: favorite.customSock.color?.code }}
                  />
                  <span className="text-slate-700">
                    {favorite.customSock.color?.name || 'Не выбран'}
                  </span>
                </div>
                {favorite.customSock.pattern && (
                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-medium text-slate-500">
                      Узор:&nbsp;
                    </span>
                    <span className="text-slate-700">
                      {favorite.customSock.pattern.name === 'Нет'
                        ? 'Нет'
                        : favorite.customSock.pattern.name}
                    </span>
                  </div>
                )}
                {favorite.customSock.picture && (
                  <div className="flex items-center gap-3 text-sm">
                    <span className="font-medium text-slate-500">
                      Картинка:&nbsp;
                    </span>
                    <span className="text-slate-700">
                      {favorite.customSock.picture.name === 'Нет'
                        ? 'Нет'
                        : favorite.customSock.picture.name}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center justify-between w-full gap-3 pt-4 mt-auto border-t sm:flex-row">
                <AddToCartButton
                  sockId={favorite.customSockId}
                  name={favorite.customSock.name}
                  price={favorite.customSock.price}
                  colorId={favorite.customSock.colorId}
                  patternId={favorite.customSock.patternId}
                  pictureId={favorite.customSock.pictureId}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
