import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance.ts';
import Sock from '../../components/customSock/Sock.tsx';
import AddToCartButton from '@/components/Buttons/AddToCart.tsx';
import AddToFavorites from '@/components/Buttons/AddToFavorites.tsx';
import { CustomSockType } from '@/types/sock.ts';
import Share from '@/components/Buttons/Share.tsx';

export default function DetailSock() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sock, setSock] = useState<CustomSockType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchSock = async () => {
      try {
        const [socksRes, favsRes] = await Promise.all([
          $api.get('/socks'),
          $api.get('/favorites'),
        ]);

        const allSocks = socksRes.data.data;
        const favorites = favsRes.data.data;

        const foundSock = allSocks.find((s: any) => s.id === Number(id));

        if (!foundSock) {
          toast.error('Носок не найден');
          navigate('/404', { replace: true });
          return;
        }

        setSock(foundSock);
        setIsFavorite(
          favorites.some((fav: any) => fav.customSockId === foundSock.id),
        );
      } catch (error) {
        console.error('Ошибка загрузки носка:', error);
        toast.error('Не удалось загрузить данные');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchSock();
    }
  }, [id, navigate]);

  const toggleFavorite = async () => {
    if (!sock) return;

    try {
      if (isFavorite) {
        await $api.delete(`/favorites/${sock.id}`);
        setIsFavorite(false);
        toast.success('Удалено из избранного');
      } else {
        await $api.post('/favorites', { id: sock.id });
        setIsFavorite(true);
        toast.success('Добавлено в избранное');
      }
    } catch (error) {
      toast.error('Ошибка при обновлении избранного');
    }
  };

  if (isLoading || !sock) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full py-10 mx-auto max-w-7xl">
      <h1 className="mb-8 text-3xl font-bold md:text-4xl text-slate-900">
        Характеристики
      </h1>
      <div className="overflow-hidden bg-white border border-gray-100 shadow-xl rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-125">
          <div className="relative flex items-center justify-center p-12 bg-gray-50 lg:col-span-5">
            <div className="w-full max-w-[320px] h-100">
              <Sock
                color={sock.color?.code}
                pattern={sock.pattern?.filename || null}
                image={sock.picture?.filename || null}
              />
            </div>
          </div>
          <div className="flex flex-col p-8 md:p-12 lg:col-span-7">
            <div className="mb-8">
              <h2 className="mb-4 text-3xl font-bold text-slate-900">
                {sock.name}
              </h2>
              <p className="text-3xl font-bold text-indigo-600">
                {sock.price}&nbsp;₽
              </p>
            </div>
            <div className="mb-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-slate-500">
                  Цвет:
                </span>
                <div
                  className="w-6 h-6 border rounded-full shrink-0"
                  style={{ backgroundColor: sock.color?.code }}
                />
                <span className="text-slate-700">
                  {sock.color?.name || 'Не выбран'}
                </span>
              </div>
              {sock.pattern && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-500">
                    Узор:&nbsp;
                  </span>
                  <span className="text-slate-700">
                    {sock.pattern.name === 'Нет' ? 'Нет' : sock.pattern.name}
                  </span>
                </div>
              )}
              {sock.pattern && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-slate-500">
                    Картинка:&nbsp;
                  </span>
                  <span className="text-slate-700">
                    {sock.picture?.name === 'Нет' ? 'Нет' : sock.picture?.name}
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col gap-4 pt-6 mt-auto border-t sm:flex-row">
              <AddToCartButton
                sockId={sock.id}
                name={sock.name}
                price={sock.price}
                colorId={sock.colorId}
                patternId={sock.patternId}
                pictureId={sock.pictureId}
              />
              <AddToFavorites
                isFavorite={isFavorite}
                favoriteHandler={toggleFavorite}
              />
              <Share sockId={sock.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
