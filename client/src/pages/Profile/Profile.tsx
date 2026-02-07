import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext, Link } from 'react-router-dom';
import {
  Loader2,
  Package,
  Layout,
  Mail,
  Calendar,
  ShoppingBag,
} from 'lucide-react';
import { toast } from 'sonner';
import $api from '../../../shared/axios.instance.ts';
import { UserType } from '../../types/auth.ts';
import ProfileForm from '../../components/Profile/ProfileForm.tsx';
import { OrderType, SavedDesignType } from '@/types/sock.ts';
import AddToCart from '@/components/Buttons/AddToCart.tsx';
import Share from '@/components/Buttons/Share.tsx';
import AddToFavorites from '@/components/Buttons/AddToFavorites.tsx';
import Sock from '@/components/customSock/Sock.tsx';
import { Button } from '@/components/ui/button.tsx';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils.ts';
import { useRefresh } from '@/common/RefreshContext.tsx';

export default function Profile() {
  const { user, setUser } = useOutletContext<{
    user: UserType | null;
    setUser: (user: UserType | null) => void;
  }>();
  const navigate = useNavigate();
  const { refreshAll } = useRefresh();

  const [data, setData] = useState<{
    history: OrderType[];
    mySave: SavedDesignType[];
    cart: OrderType[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [modal, setModal] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string>('');

  useEffect(() => {
    const getData = async (): Promise<void> => {
      if (!user) return;

      try {
        const [historyRes, mySockRes, cartRes] = await Promise.all([
          $api.get('/orders'),
          $api.get('/socks'),
          $api.get('/orders/cart'),
        ]);

        setData({
          history: historyRes.data.data,
          mySave: mySockRes.data.data,
          cart: cartRes.data.data,
        });
      } catch (error: any) {
        console.error('Ошибка загрузки данных: ', error);
        toast.error('Не удалось загрузить данные профиля');
        if (error.response?.status === 404) {
          navigate('/404', { replace: true });
        }
      } finally {
        setIsLoading(false);
      }
    };
    getData();
  }, [user, navigate]);

  const deleteSock = async (id: number) => {
    try {
      const response = await $api.delete(`/socks/${id}`);
      if (response.status === 200) {
        setData((prev) =>
          prev
            ? { ...prev, mySave: prev.mySave.filter((s) => s.id !== id) }
            : null,
        );
        toast.success('Удалено из моей коллекции');
        refreshAll();
      }
    } catch (error) {
      console.error('Ошибка удаления: ', error);
      toast.error('Ошибка при удалении');
    }
  };

  const updateProfile = async (upProfile: any) => {
    if (!user) return;
    setIsLoading(true);
    setServerError('');
    try {
      const response = await $api.put(`/user/profile/${user.id}`, upProfile);
      if (response.status === 204 || response.status === 200) {
        toast.success('Профиль обновлен');
        const updatedUser = response.data.data.user;
        if (updatedUser && updatedUser.id) {
          setUser(updatedUser);
        }
        setModal(false);
      }
    } catch (error: any) {
      console.error('Ошибка обновления: ', error);
      const message = error.response?.data?.message;

      if (message) {
        setServerError(message);
      } else {
        toast.error('Ошибка при обновлении профиля');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
      </div>
    );
  }

  const formattedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'неизвестно';

  return (
    <div className="w-full px-4 py-10 md:px-0">
      <div className="mb-10">
        <h1 className="text-3xl font-bold md:text-4xl text-slate-900">
          Личный кабинет
        </h1>
        <p className="mt-2 text-slate-500">
          Добро пожаловать,&nbsp;
          <span className="font-semibold text-indigo-600">{user.username}</span>
          !
        </p>
      </div>
      <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="order-2 space-y-8 lg:col-span-8 lg:order-1">
          <div className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-2xl">
            <div className="flex items-center gap-3 p-6 border-b border-gray-100">
              <div className="p-2 rounded-lg bg-indigo-50">
                <ShoppingBag className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                История заказов
              </h3>
            </div>
            <div className="p-6">
              {data && data.history.length > 0 ? (
                <div className="space-y-4">
                  {data.history.map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 transition-colors border border-gray-100 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 transition-colors bg-gray-100 rounded-full text-slate-500">
                          <Package className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">
                            {order.name || `Заказ #${order.id}`}
                          </p>
                          <p className="text-sm text-slate-500">
                            {order.createdAt &&
                              new Date(order.createdAt).toLocaleDateString(
                                'ru-RU',
                              )}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-indigo-600">
                          {(order.totalPrice || 0).toLocaleString('ru-RU')} ₽
                        </p>
                        <p className="text-sm font-medium text-slate-400">
                          Количество товаров:&nbsp;
                          {order.items?.length ||
                            order.customSocks?.length ||
                            0}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gray-50">
                    <ShoppingBag className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="mb-6 text-lg font-medium text-slate-900">
                    Заказов пока нет
                  </p>
                  <button
                    onClick={() =>
                      data?.cart?.some(
                        (order) => (order.customSocks?.length ?? 0) > 0,
                      )
                        ? navigate('/cart')
                        : navigate('/create')
                    }
                    className="px-6 py-3 font-semibold text-white transition-all bg-indigo-600 shadow-lg rounded-xl hover:bg-indigo-700 shadow-indigo-200"
                  >
                    Сделать заказ
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-2xl">
            <div className="flex items-center gap-3 p-6 border-b border-gray-100">
              <div className="p-2 rounded-lg bg-pink-50">
                <Layout className="w-5 h-5 text-pink-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Моя коллекция
              </h3>
            </div>
            <div className="p-6">
              {data && data.mySave.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {data.mySave.map((design) => (
                    <div
                      key={design.id}
                      className="relative flex flex-col overflow-hidden transition-shadow bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md"
                    >
                      <Share sockId={design.id} isBadge={true} />
                      <AddToFavorites
                        sockId={design.id}
                        colorId={design.colorId!}
                        patternId={design.patternId}
                        pictureId={design.pictureId}
                        price={design.price}
                        name={design.name}
                        isBadge={true}
                      />
                      <Link to={`/create/${design.id}`}>
                        <div className="relative flex items-center justify-center h-64 p-6 bg-gray-50">
                          <div className="w-55 h-55">
                            <Sock
                              color={design.color?.code}
                              pattern={design.pattern?.filename || null}
                              image={design.picture?.filename || null}
                            />
                          </div>
                        </div>
                      </Link>
                      <div className="flex flex-col p-6 grow">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <h3 className="text-lg font-semibold text-slate-800 line-clamp-2">
                            <Link
                              className="transition-colors hover:text-indigo-600"
                              to={`/create/${design.id}`}
                            >
                              {design.name}
                            </Link>
                          </h3>
                        </div>
                        <div className="flex items-start justify-between mb-4">
                          <p className="text-xl font-bold text-indigo-600">
                            {design.price}&nbsp;₽
                          </p>
                        </div>
                        <div className="mb-4 space-y-2 grow">
                          <div className="flex items-center gap-3 text-sm">
                            <span className="font-medium text-slate-500">
                              Цвет:
                            </span>
                            <div
                              className="w-5 h-5 border rounded-full shrink-0"
                              style={{
                                backgroundColor: design.color?.code,
                              }}
                            />
                            <span className="text-slate-700">
                              {design.color?.name || 'Не выбран'}
                            </span>
                          </div>
                          {design.pattern && (
                            <div className="flex items-center gap-3 text-sm">
                              <span className="font-medium text-slate-500">
                                Узор:&nbsp;
                              </span>
                              <span className="text-slate-700">
                                {design.pattern.name === 'Нет'
                                  ? 'Нет'
                                  : design.pattern.name}
                              </span>
                            </div>
                          )}
                          {design.picture && (
                            <div className="flex items-center gap-3 text-sm">
                              <span className="font-medium text-slate-500">
                                Картинка:&nbsp;
                              </span>
                              <span className="text-slate-700">
                                {design.picture.name === 'Нет'
                                  ? 'Нет'
                                  : design.picture.name}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-center justify-between w-full gap-3 pt-4 mt-auto border-t">
                          <AddToCart
                            sockId={design.id}
                            name={design.name}
                            price={design.price}
                            colorId={design.colorId!}
                            patternId={design.patternId}
                            pictureId={design.pictureId}
                            className={cn('text-sm rounded-lg h-14')}
                          />
                          <Button
                            onClick={() => deleteSock(design.id)}
                            className="flex items-center justify-center w-full px-4 py-2 text-sm font-medium text-red-600 transition-colors bg-white border border-red-200 rounded-lg hover:bg-red-50"
                          >
                            Удалить
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gray-50">
                    <Layout className="w-8 h-8 text-gray-300" />
                  </div>
                  <p className="text-lg font-medium text-slate-900">
                    Нет сохраненных коллекций
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="order-1 lg:col-span-4 lg:order-2">
          <div className="sticky p-6 bg-white border border-gray-200 shadow-sm top-6 rounded-2xl lg:p-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-24 h-24 mb-4 text-3xl font-bold text-indigo-600 bg-indigo-100 rounded-full">
                {user.username?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h2 className="mb-1 text-2xl font-bold text-slate-900">
                {user.username}
              </h2>
              <div className="flex items-center gap-2 mb-6 text-slate-500">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{user.email}</span>
              </div>
              <div className="w-full my-4 border-t border-gray-100"></div>
              {formattedDate && (
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Calendar className="w-4 h-4" />
                    <span>Дата регистрации:&nbsp;&nbsp;</span>
                  </div>
                  <span className="font-medium text-slate-900">
                    {formattedDate}
                  </span>
                </div>
              )}
              <div className="w-full space-y-4"></div>
              <button
                onClick={() => setModal(true)}
                className="flex items-center justify-center w-full gap-2 px-4 py-3 mt-8 font-medium transition-all border border-gray-200 rounded-xl text-slate-700 hover:bg-gray-50 hover:text-indigo-600 hover:border-indigo-200"
              >
                Редактировать профиль
              </button>
            </div>
          </div>
        </div>
      </div>
      <Dialog open={modal} onOpenChange={setModal}>
        <DialogContent className="sm:max-w-106.25 bg-white">
          <DialogHeader>
            <DialogTitle>Редактирование профиля</DialogTitle>
            <DialogDescription>
              Вы можете обновить имя пользователя и почту
            </DialogDescription>
          </DialogHeader>
          <ProfileForm
            update={updateProfile}
            initProfile={user}
            setModal={setModal}
            serverError={serverError}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
