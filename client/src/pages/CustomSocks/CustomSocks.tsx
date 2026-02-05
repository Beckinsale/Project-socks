import React, { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Heart, Loader2, ShoppingCart, Share2, Ban, Check } from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance.ts';
import { UserType } from '../../types/auth.ts';
import { Color, Pattern, Picture, Data, CustomSock } from '../../types/sock.ts';
import Sock from '../../components/customSock/Sock.tsx';
<<<<<<< HEAD
import ColorFilter from '../../components/filters/ColorFilter.tsx';
import PatternFilter from '../../components/filters/PatternFilter.tsx';
import PictureFilter from '../../components/filters/PictureFilter.tsx';
=======
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
>>>>>>> dev

export default function ConstructorSocks() {
  const { user } = useOutletContext<UserType | null>();
  const navigate = useNavigate();

  const [data, setData] = useState<Data | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [isFavoriteLoading, setIsFavoriteLoading] = useState<boolean>(false);
  const [sockName, setSockName] = useState<string>('Кастомный носок');
<<<<<<< HEAD
  const [price, setPrice] = useState<number>(900);
  const [quantity, setQuantity] = useState<number>(0);

  const [isColor, setIsColor] = useState<Color | null>(null);
  const [isPattern, setisPattern] = useState<Pattern | null>(null);
  const [isPicture, setisPicture] = useState<Picture | null>(null);

  useEffect(() => {
    const allData = async (): Promise<void> => {
=======
  const [price, setPrice] = useState<number>(990);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);
  const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
  const [selectedPicture, setSelectedPicture] = useState<Picture | null>(null);

  useEffect(() => {
    const getData = async () => {
>>>>>>> dev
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
<<<<<<< HEAD

    allData();
  }, [navigate]);
=======
    getData();
  }, []);

  useEffect(() => {
    let base = 990;
    if (selectedPattern) base += 100;
    if (selectedPicture) base += 150;
    setPrice(base);
  }, [selectedPattern, selectedPicture]);
>>>>>>> dev

  const createCustomSock = async (): Promise<number | null> => {
    if (!selectedColor) return null;

    try {
      const payload: CustomSock = {
        name: sockName,
        price: price,
        colorId: selectedColor.id,
        patternId: selectedPattern?.id || null,
        pictureId: selectedPicture?.id || null,
        quantity: 1,
      };

      const response = await $api.post('/customSocks', payload);
      if (response.status === 201 || response.status === 200) {
        return response.data.data.id;
      }
    } catch (error) {
      console.error(error);
      toast.error('Ошибка сохранения носка');
    }
    return null;
  };

  const addToCart = async () => {
    if (!user) {
      toast.error('Войдите в систему', {
        description: 'Чтобы добавить товар в корзину',
      });
      return;
    }

    toast.promise(
      async () => {
        let sockId = await createCustomSock();
        if (!sockId) throw new Error('Не удалось создать носок');
        await $api.post('/orders', {
          customSocksId: sockId,
          totalPrice: price,
          status: 'pending',
        });
      },
      {
        loading: 'Добавляем в корзину...',
        success: 'Товар добавлен в корзину!',
        error: 'Ошибка при добавлении',
      },
    );
  };

  const toggleFavorite = async () => {
    if (!user) return toast.error('Нужна авторизация');

    setIsFavoriteLoading(true);
    try {
      let sockId = await createCustomSock();
      if (sockId) {
        await $api.post('/favorites/items', { customSocksId: sockId });
        setIsFavorite(true);
        toast.success('Добавлено в избранное');
      }
    } catch (e) {
      toast.error('Ошибка избранного');
    } finally {
      setIsFavoriteLoading(false);
    }
  };

<<<<<<< HEAD
  const addToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      let sockId = customSockId;

      if (!sockId) {
        sockId = await createCustomSock();
        if (!sockId) {
          setIsLoading(false);
          return;
        }
      }

      const response = await $api.post('/orders', {
        customSocksId: sockId,
        totalPrice: price,
        status: 'pending',
      });

      if (response.status === 201 || response.status === 200) {
        setQuantity(quantity + 1);
      }
    } catch (error: any) {
      console.error('Ошибка добавления в корзину: ', error);
      if (error.response?.status === 404) {
        navigate('/404', { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const delToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const sockId = customSockId;

      if (!quantity || !sockId) {
        return setIsLoading(false);
      }

      const response = await $api.delete(`/cart/iteam/${sockId}`);
      if (response.status === 204 || response.status === 200) {
        setQuantity(quantity - 1);
      }
    } catch (error: any) {
      console.error('Ошибка удаления из корзины: ', error);
      if (error.response?.status === 404) {
        navigate('/404', { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let calculatedPrice = 900;
    if (isPattern) calculatedPrice += 100;
    if (isPicture) calculatedPrice += 175;
    setPrice(calculatedPrice);
  }, [isPattern, isPicture]);

  if (isLoading || !data) {
    return <div>Загрузка...</div>;
  }
=======
  if (isLoading || !data)
    return <div className="p-10 text-center">Загрузка конструктора...</div>;
>>>>>>> dev

  return (
    <div className="px-4 py-10 font-sans bg-white">
      <div className="mb-8 space-y-2 text-center">
        <h1 className="text-3xl font-bold md:text-4xl text-slate-900">
          Конструктор Носков
        </h1>
        <p className="text-slate-500">
          Создайте свой уникальный дизайн за 3 шага
        </p>
      </div>
      <div className="max-w-6xl mx-auto overflow-hidden bg-white border border-gray-100 shadow-xl rounded-3xl">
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

            <div className="pt-4 mt-auto text-center">
              <p className="mb-1 text-sm font-medium text-slate-400">Цена:</p>
              <p className="text-3xl font-bold text-slate-900">{price} ₽</p>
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
                        'w-12 h-12 rounded-full border-2 transition-all shadow-sm hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500',
                        isActive
                          ? 'border-indigo-600 scale-110 ring-2 ring-indigo-100'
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
                        <Ban className='text-indigo-500'/>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col items-center w-full gap-4 pt-6 mt-auto sm:flex-row">
              <Button
                onClick={addToCart}
                className="w-full sm:flex-1 h-14 text-lg font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:shadow-xl hover:-translate-y-0.5"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />В корзину
              </Button>
              <div className="flex w-full gap-3 sm:w-auto">
                <Button
                  variant="outline"
                  className={cn(
                    'h-14 flex-1 sm:w-14 rounded-xl border-gray-200',
                    isFavorite && 'text-red-500 bg-red-50 border-red-200',
                  )}
                  onClick={toggleFavorite}
                >
                  {isFavoriteLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Heart
                      className={cn('w-5 h-5', isFavorite && 'fill-current')}
                    />
                  )}
                  <span className="ml-2 sm:hidden">В избранное</span>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-gray-200 h-14 sm:w-14 rounded-xl text-slate-600"
                  onClick={() => toast.success('Ссылка скопирована!')}
                >
                  <Share2 className="w-5 h-5" />
                  <span className="ml-2 sm:hidden">Поделиться</span>
                </Button>
              </div>
            </div>
          </div>
<<<<<<< HEAD
        </div>

        <div>
          <ColorFilter
            isColor={isColor}
            setIsColor={setIsColor}
            colors={data.colors}
          />

          <PatternFilter
            isPattern={isPattern}
            setisPattern={setisPattern}
            patterns={data.patterns}
          />

          <PictureFilter
            isPicture={isPicture}
            setisPicture={setisPicture}
            pictures={data.pictures}
          />
=======
>>>>>>> dev
        </div>
      </div>
    </div>
  );
}
