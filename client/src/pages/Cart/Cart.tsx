import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { Loader2, ShoppingBag, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance';
import Sock from '@/components/customSock/Sock';
import { UserType } from '../../types/auth';
import { Button } from '@/components/ui/button';
import { CustomSockType, OrderType } from '@/types/sock';
import AddToCart from '@/components/Buttons/AddToCart';
import AddToFavorites from '@/components/Buttons/AddToFavorites';
import { cn } from '@/lib/utils';
import { useRefresh } from '@/common/RefreshContext';

export default function Cart() {
  const [isLoading, setIsLoading] = useState(true);
  const [socks, setSocks] = useState<CustomSockType[]>([]);
  const [sumCart, setSumCart] = useState(0);
  const { user } = useOutletContext<{ user: UserType | null }>();
  const navigate = useNavigate();
  const { refreshCart, refreshAll } = useRefresh();

  useEffect(() => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    $api('/orders/cart')
      .then((response) => {
        if (response && response.status === 200) {
          const allSocks: CustomSockType[] = response.data.data
            .map((order: OrderType) =>
              (order.customSocks || []).map(
                (sock: any) => sock.CustomSocks || sock,
              ),
            )
            .flat();

          setSocks(allSocks);
        }
      })
      .catch((err) => {
        console.error('Ошибка: ', err);
        toast.error('Не удалось загрузить корзину');
      })
      .finally(() => setIsLoading(false));
  }, [user]);

  useEffect(() => {
    const sum = socks.reduce(
      (acc, sock) => acc + (sock?.price || 0) * (sock?.quantity || 0),
      0,
    );
    setSumCart(sum);
  }, [socks]);

  const removeToCart = async (id: number | undefined) => {
    if (id === undefined) return;
    try {
      const response = await $api.delete(`/orders/cart/items/${id}`);
      if (response.status === 200) {
        setSocks((prev) => prev.filter((p) => p.id !== id));
        toast.success('Удалено из корзины');
        refreshCart();
      }
    } catch (error) {
      console.error('Ошибка удаления: ', error);
      toast.error('Не удалось удалить товар');
    }
  };

  const orderToCart = async () => {
    try {
      if (socks.length < 1) return toast.error('Корзина пуста!');

      const response = await $api.post('/orders', {
        socks,
        totalSum: sumCart,
        email: user?.email,
      });

      if (response.status === 200 || response.status === 201) {
        setSocks([]);
        toast.success('Заказ успешно оформлен');
        refreshAll();
        navigate('/profile');
      }
    } catch (error) {
      console.error('Ошибка: ', error);
      toast.error('Ошибка оформления заказа!');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-10 text-center">
        <h2 className="mb-4 text-2xl font-bold text-slate-900">
          Необходима авторизация
        </h2>
        <p className="mb-6 text-slate-600">
          Войдите в систему, чтобы управлять корзиной
        </p>
        <Link to="/login" className="text-indigo-600 hover:underline">
          Войти
        </Link>
      </div>
    );
  }

  if (socks.length === 0) {
    return (
      <div className="w-full px-4 py-10 mx-auto max-w-7xl md:px-6">
        <h1 className="mb-8 text-3xl font-bold md:text-4xl text-slate-900">
          Корзина
        </h1>
        <div className="flex flex-col items-center justify-center p-10 text-center bg-white border border-gray-200 shadow-sm rounded-xl min-h-100">
          <div className="p-4 mb-4 rounded-full bg-gray-50">
            <ShoppingBag className="w-12 h-12 text-gray-300" />
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900">
            Корзина пуста
          </h2>
          <p className="max-w-md mb-8 text-slate-500">
            Похоже, вы еще ничего не добавили. Вам предоставился шанс создать
            свой уникальный дизайн носков прямо сейчас! 🚀
          </p>
          <Button
            onClick={() => navigate('/create')}
            className="px-8 py-6 text-lg text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl"
          >
            Перейти к созданию
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-10">
      <div className="flex items-end gap-3 mb-8">
        <h1 className="text-3xl font-bold md:text-4xl text-slate-900">
          Корзина
        </h1>
        <p className="flex items-center justify-center w-6 h-6 mb-0.5 text-sm font-medium bg-gray-100 rounded-full cursor-default text-slate-500">
          {socks.length}
        </p>
      </div>

      <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {socks.map((sock) => (
            <div
              key={sock.id}
              className="flex flex-col items-center gap-6 p-6 transition-shadow bg-white border border-gray-200 shadow-sm group sm:flex-row rounded-xl hover:shadow-md"
            >
              <Link
                className="transition-colors hover:text-indigo-600"
                to={`/create/${sock.id}`}
              >
                <div className="relative flex items-center justify-center w-24 h-24 border border-gray-100 rounded-lg shrink-0 bg-gray-50">
                  <div className="w-20 h-20">
                    <Sock
                      color={sock?.color?.code}
                      pattern={sock?.pattern?.filename || null}
                      image={sock?.picture?.filename || null}
                    />
                  </div>
                </div>
              </Link>
              <div className="flex flex-col items-center flex-1 w-full gap-4 text-center sm:items-start sm:text-left">
                <h3 className="text-lg font-bold text-slate-900">
                  <Link
                    className="transition-colors hover:text-indigo-600"
                    to={`/create/${sock.id}`}
                  >
                    {sock.name}
                  </Link>
                </h3>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-1 text-sm sm:justify-start text-slate-500">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-slate-500">
                      Цвет:
                    </span>
                    <div
                      className="w-6 h-6 border rounded-full shrink-0"
                      style={{ backgroundColor: sock.color?.code }}
                    />
                    <span className="text-slate-700">{sock.pattern.name}</span>
                  </div>
                  {sock?.pattern && (
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-500">
                        Узор:&nbsp;
                      </span>
                      <span className="text-slate-700">
                        {sock.pattern.name === 'Нет'
                          ? 'Нет'
                          : sock.pattern.name}
                      </span>
                    </div>
                  )}
                  {sock?.picture && (
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-500">
                        Картинка:&nbsp;
                      </span>
                      <span className="text-slate-700">
                        {sock.picture.name === 'Нет'
                          ? 'Нет'
                          : sock.picture.name}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col items-center w-full gap-4 mt-4 sm:items-end sm:w-auto sm:mt-0">
                <div className="text-xl font-bold text-indigo-600">
                  {sock.price * (sock.quantity ?? 1)}&nbsp;₽
                </div>
                <div className="flex items-center gap-3">
                  <button className="p-2 text-slate-400">
                    <AddToFavorites
                      sockId={sock.id}
                      colorId={sock.colorId}
                      patternId={sock.patternId}
                      pictureId={sock.pictureId}
                      price={sock.price}
                      name={sock.name}
                      isFavorite={true}
                      isBadge={true}
                      className={cn('relative top-auto right-auto w-5 h-5')}
                    />
                  </button>
                  <AddToCart
                    sockId={sock.id}
                    name={sock.name}
                    price={sock.price}
                    colorId={sock.colorId!}
                    patternId={sock.patternId}
                    pictureId={sock.pictureId}
                    initialQuantity={sock.quantity}
                    onQuantityChange={(newQty, newId) => {
                      setSocks((prev) =>
                        prev.map((p) =>
                          p.id === sock.id
                            ? { ...p, quantity: newQty, id: newId ?? p.id }
                            : p,
                        ),
                      );
                    }}
                    className="w-32 h-10 text-sm sm:w-32"
                  />
                  <button
                    onClick={() => removeToCart(sock.id)}
                    className="p-2 transition-all rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50"
                    title="Удалить"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="sticky lg:col-span-4 top-20">
          <div className="p-6 space-y-6 bg-white border border-gray-200 shadow-sm rounded-xl">
            <h2 className="text-xl font-bold text-slate-900">Сумма заказа</h2>
            <div className="pb-6 space-y-3 border-b border-gray-100">
              <div className="flex justify-between text-slate-500">
                <span>Товары ({socks.length})</span>
                <span>{sumCart}&nbsp;₽</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Доставка</span>
                <span className="font-medium text-green-600">
                  Почти бесплатно
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-slate-900">Итого</span>
              <span className="text-2xl font-bold text-indigo-600">
                {sumCart}&nbsp;₽
              </span>
            </div>
            <button
              onClick={orderToCart}
              className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-100 transition-all hover:shadow-xl active:scale-[0.98]"
            >
              <span>Оформить заказ</span>
            </button>
            <p className="mt-4 text-xs leading-relaxed text-center text-slate-400">
              Нажимая кнопку, вы автоматически соглашаетесь
              <span
                className="ml-1 transition-colors border-b border-dotted border-slate-400 cursor-help hover:text-indigo-600 hover:border-indigo-600"
                title="Пожалуйста, нам очень нужно на море..."
              >
                оплатить отпуск создателей этого сайта
              </span>
              &nbsp; 🏝️
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
