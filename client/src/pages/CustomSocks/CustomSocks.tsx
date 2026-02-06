import { useEffect, useState } from 'react';
import { Loader2, Ban, Check } from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance.ts';
import {
  Color,
  Pattern,
  Picture,
  Data,
  CustomSockType,
  FavoritesType,
} from '../../types/sock.ts';
import Sock from '../../components/customSock/Sock.tsx';
import { cn } from '@/lib/utils';
import AddToCartButton from '../../components/Buttons/AddToCart.tsx';
import AddToFavorites from '@/components/Buttons/AddToFavorites.tsx';
import { useOutletContext } from 'react-router-dom';
import { UserType } from '../../types/auth.ts';

export default function ConstructorSocks() {
  const [data, setData] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [customSockId, setCustomSockId] = useState<number | null>(null);
  const [quantity, setQuantity] = useState<number>(0);
  const [lastCreatedSockId, setLastCreatedSockId] = useState<number>(0);
  const [sockName, _] = useState<string>('Носок');
  const [price, setPrice] = useState<number>(990);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const [selectedPicture, setSelectedPicture] = useState<Picture | null>(null);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const { user } = useOutletContext<{ user: UserType | null }>();

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await $api.get<{ data: Data }>('/resources');
        const { colors, patterns, pictures } = response.data.data;

        setData({ colors, patterns, pictures });

        if (colors.length > 0) setSelectedColor(colors[0]);
        if (patterns.length > 0) setSelectedPattern(patterns[0]);
        if (pictures.length > 0) setSelectedPicture(pictures[0]);
      } catch (error: any) {
        console.error('Ошибка:', error);
        toast.error('Не удалось загрузить данные конструктора');
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, []);

  const checkExistingSock = async () => {
    if (!user) return null;

    try {
      const [socksRes, favsRes] = await Promise.all([
        $api.get('/socks'),
        $api.get('/favorites'),
      ]);

      const socks = socksRes.data.data;
      const favorites = favsRes.data.data;

      if (socks.length > 0) {
        setLastCreatedSockId(socks[0].id);
      }

      const matchingSock = socks.find(
        (sock: CustomSockType) =>
          Number(sock.colorId) === Number(selectedColor?.id) &&
          (Number(sock.patternId) || null) ===
            (Number(selectedPattern?.id) || null) &&
          (Number(sock.pictureId) || null) ===
            (Number(selectedPicture?.id) || null),
      );

      if (matchingSock) {
        setCustomSockId(matchingSock.id);
        const isFav = favorites.some(
          (fav: FavoritesType) => fav.customSockId === matchingSock.id,
        );
        setIsFavorite(isFav);
        return matchingSock.id;
      }
    } catch (error) {
      console.error('Ошибка при проверке носка:', error);
    }
    return null;
  };

  useEffect(() => {
    setCustomSockId(null);
    setQuantity(0);
    setIsFavorite(false);
    checkExistingSock();
  }, [selectedColor, selectedPattern, selectedPicture, user]);

  useEffect(() => {
    let base = 990;
    selectedPattern !== data?.patterns[0] ? (base += 100) : base;
    selectedPicture !== data?.pictures[0] ? (base += 150) : base;
    setPrice(base);
  }, [selectedPattern, selectedPicture]);

  const createCustomSock = async (): Promise<number | null> => {
    if (!selectedColor) return null;

    try {
      const existingId = await checkExistingSock();
      if (existingId) return existingId;

      const payload: CustomSockType = {
        name: `Носок ID #${lastCreatedSockId + 1}`,
        price: price,
        colorId: selectedColor.id,
        patternId: selectedPattern?.id || null,
        pictureId: selectedPicture?.id || null,
        quantity: 1,
      };

      const response = await $api.post('/orders/cart', payload);
      if (response.status === 201 || response.status === 200) {
        const newId = await checkExistingSock();
        return newId || response.data.data.id;
      }
    } catch (error) {
      console.error(error);
      toast.error('Ошибка сохранения носка');
    }
    return null;
  };

  const toggleFavorite = async () => {
    if (!user) return toast.error('Нужна авторизация');
    try {
      let sockId = customSockId || (await createCustomSock());

      if (sockId) {
        const response = await $api.post('/favorites', { id: sockId });
        const { isFavorite, message } = response.data;
        setIsFavorite(isFavorite);
        if (isFavorite) {
          toast.success(message || 'Добавлено в избранное');
        } else {
          toast.info(message || 'Удалено из избранного');
        }
      }
    } catch (e) {
      console.error(e);
      toast.error('Ошибка при обновлении избранного');
    }
  };

  if (isLoading || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="py-10 font-sans bg-white ">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-3xl font-bold md:text-4xl text-slate-900">
          Конструктор носков
        </h1>
        <p className="text-slate-500">
          Создайте свой уникальный дизайн за 3 шага
        </p>
      </div>
      <div className="mx-auto overflow-hidden bg-white border border-gray-100 shadow-xl rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-150">
          <div className="relative flex flex-col p-8 border-r border-gray-100 lg:col-span-5 bg-gray-50/50">
            <div className="flex items-center justify-center flex-1 py-10">
              <div className="w-full max-w-[320px] h-112.5 relative drop-shadow-2xl">
                <Sock
                  color={selectedColor?.code}
                  pattern={selectedPattern?.filename || null}
                  image={selectedPicture?.filename || null}
                />
              </div>
            </div>

            <div className="mt-auto text-center py-7">
              <p className="text-3xl font-bold text-indigo-600">
                {price}&nbsp;₽
              </p>
            </div>
          </div>
          <div className="p-8 space-y-10 bg-white lg:col-span-7 lg:p-12">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">
                1. Выберите базовый цвет
              </h3>
              <div className="flex flex-wrap gap-4">
                {data.colors.map((color) => {
                  const isActive = selectedColor?.id === color.id;
                  return (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'w-12 h-12 rounded-full border-2 transition-all shadow-sm hover:scale-110 focus:outline-none',
                        isActive
                          ? 'border-indigo-600 scale-110'
                          : 'border-transparent',
                      )}
                      style={{ backgroundColor: color.code }}
                      title={color.name}
                    >
                      {isActive && (
                        <Check className="w-6 h-6 mx-auto text-white/50" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">
                2. Выберите узор
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {data.patterns.map((pat) => {
                  const isActive = selectedPattern?.id === pat.id;
                  return (
                    <button
                      key={pat.id}
                      onClick={() => setSelectedPattern(pat)}
                      className={cn(
                        'px-4 py-3 rounded-xl border text-sm font-medium transition-all hover:bg-gray-50 truncate',
                        isActive
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600'
                          : 'border-gray-200 text-slate-600',
                      )}
                    >
                      {pat.name}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800">
                3. Выберите картинку
              </h3>
              <div className="flex flex-wrap gap-3">
                {data.pictures.map((pic) => {
                  const isActive = selectedPicture?.id === pic.id;
                  return (
                    <button
                      key={pic.id}
                      onClick={() => setSelectedPicture(pic)}
                      className={cn(
                        'w-14 h-14 flex items-center justify-center rounded-xl border transition-all hover:bg-gray-50 p-2',
                        isActive
                          ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                          : 'border-gray-200',
                      )}
                      title={pic.name}
                    >
                      {pic.filename ? (
                        <img
                          src={`/pictures/${pic.filename}`}
                          alt={pic.name}
                          className="object-contain w-6 h-6 drop-shadow-sm"
                        />
                      ) : (
                        <Ban className="text-indigo-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col items-center w-full gap-4 pt-6 mt-auto border-t sm:flex-row">
              <AddToCartButton
                key={`${selectedColor?.id}-${selectedPattern?.id}-${selectedPicture?.id}`}
                sockId={customSockId}
                name={sockName}
                colorId={selectedColor?.id}
                patternId={selectedPattern?.id}
                pictureId={selectedPicture?.id}
                initialQuantity={quantity}
                onQuantityChange={setQuantity}
                price={price}
                onCreateSock={createCustomSock}
              />
              <div className="flex w-full gap-3 sm:w-auto">
                <AddToFavorites
                  isFavorite={isFavorite}
                  favoriteHandler={toggleFavorite}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
