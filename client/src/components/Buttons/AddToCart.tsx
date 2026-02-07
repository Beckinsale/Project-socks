import { useState, useEffect } from 'react';
import { Minus, Plus, Loader2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import $api from '../../../shared/axios.instance';
import { toast } from 'sonner';
import { useRefresh } from '@/common/RefreshContext';
import { UserType } from '@/types/auth';
import { useOutletContext } from 'react-router-dom';

interface AddToCartProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  sockId?: number | null;
  name?: string;
  price?: number;
  colorId: number;
  patternId?: number | null;
  pictureId?: number | null;
  initialQuantity?: number;
  onQuantityChange?: (newQuantity: number, newId?: number | null) => void;
  className?: string;
  children?: React.ReactNode;
}

export default function AddToCart({
  sockId: initialSockId,
  price,
  colorId,
  patternId,
  pictureId,
  onQuantityChange,
  className,
  children,
  initialQuantity = 0,
  name = 'Новый носок',
  ...props
}: AddToCartProps) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [activeSockId, setActiveSockId] = useState<number | null>(
    initialSockId || null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { refreshCart } = useRefresh();
  const { user } = useOutletContext<{ user: UserType | null }>();

  useEffect(() => {
    setActiveSockId(initialSockId || null);
    setQuantity(initialQuantity);
  }, [initialSockId, initialQuantity]);

  useEffect(() => {
    const checkStatus = async () => {
      if (!user) return;
      try {
        const [socksRes, cartRes] = await Promise.all([
          $api.get('/socks'),
          $api.get('/orders/cart'),
        ]);

        const socks = socksRes.data.data;
        const cartOrders = cartRes.data.data;

        let foundSockId = initialSockId || null;

        if (!foundSockId) {
          const matchingSock = socks.find((s: any) => {
            return (
              Number(s.colorId) === Number(colorId) &&
              (s.patternId || null) === (patternId || null) &&
              (s.pictureId || null) === (pictureId || null)
            );
          });
          if (matchingSock) foundSockId = matchingSock.id;
        }

        if (foundSockId) {
          setActiveSockId(foundSockId);

          if (cartOrders && cartOrders.length > 0) {
            const allCartSocks = cartOrders.flatMap(
              (order: any) => order.customSocks || [],
            );
            const cartItem = allCartSocks.find(
              (s: any) => (s.CustomSocks?.id || s.id) === foundSockId,
            );

            const newQty = cartItem ? cartItem.quantity : 0;
            setQuantity(newQty);
            if (newQty !== quantity) {
              onQuantityChange?.(newQty, foundSockId);
            }
          }
        } else {
          setQuantity(0);
        }
      } catch (error) {
        console.error('Ошибка проверки статуса:', error);
      }
    };

    if (initialQuantity === 0) {
      checkStatus();
    }
  }, [initialSockId, colorId, patternId, pictureId, user]);

  const addToCartHandler = async () => {
    if (!user) {
      toast.error('Нужна авторизация');
      return;
    }

    setIsLoading(true);
    try {
      const socksResponse = await $api.get('/socks');
      const lastId = socksResponse.data.data[0]?.id || 0;
      const finalName = `Носок #${lastId + 1}`;

      const payload = {
        name: finalName,
        price: price || 990,
        colorId,
        patternId: patternId || null,
        pictureId: pictureId || null,
        quantity: 1,
      };

      const response = await $api.post('/orders/cart', payload);
      if (response.status === 201 || response.status === 200) {
        toast.success('Добавлено в корзину');

        const cartRes = await $api.get('/orders/cart');
        const cartOrders = cartRes.data.data;

        if (cartOrders && cartOrders.length > 0) {
          const allCartSocks = cartOrders.flatMap(
            (order: any) => order.customSocks || [],
          );
          const matchingSock = allCartSocks.find((s: any) => {
            const sock = s.CustomSocks || s;
            return (
              Number(sock.colorId) === Number(colorId) &&
              (sock.patternId || null) === (patternId || null) &&
              (sock.pictureId || null) === (pictureId || null)
            );
          });

          if (matchingSock) {
            const sockData = matchingSock.CustomSocks || matchingSock;
            setActiveSockId(sockData.id);
            setQuantity(matchingSock.quantity);
            onQuantityChange?.(matchingSock.quantity, sockData.id);
          }
        }
        refreshCart();
      }
    } catch (error) {
      console.error(error);
      toast.error('Ошибка добавления в корзину');
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantityHandler = async (action: 'increase' | 'decrease') => {
    if (!activeSockId) return;
    setIsLoading(true);
    try {
      if (action === 'decrease' && quantity === 1) {
        const response = await $api.delete(
          `/orders/cart/items/${activeSockId}`,
        );
        if (response.status === 200 || response.status === 204) {
          setQuantity(0);
          onQuantityChange?.(0, null); // Сбрасываем ID, так как носок в БД удален
          setActiveSockId(null);
        }
      } else {
        const response = await $api.put(`/orders/cart/items/${activeSockId}`, {
          action,
        });
        if (response.status === 200) {
          const newQty = action === 'increase' ? quantity + 1 : quantity - 1;
          setQuantity(newQty);
          onQuantityChange?.(newQty, activeSockId);
        }
      }
      refreshCart();
    } catch (error) {
      console.error(error);
      toast.error('Ошибка обновления корзины');
    } finally {
      setIsLoading(false);
    }
  };

  if (quantity === 0) {
    return (
      <Button
        className={cn(
          'w-full sm:flex-1 h-14 text-lg font-semibold rounded-xl border-2 border-transparent box-border',
          'bg-indigo-600 hover:bg-indigo-700 text-white',
          'shadow-lg shadow-indigo-200 transition-all hover:shadow-xl',
          className,
        )}
        onClick={addToCartHandler}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
        ) : (
          <ShoppingCart className="w-5 h-5 mr-2" />
        )}
        {children || 'В корзину'}
      </Button>
    );
  }

  return (
    <div
      className={cn(
        'w-full sm:flex-1 h-14 flex items-center justify-between p-1 box-border',
        'bg-indigo-50 border-2 border-indigo-100 rounded-xl',
        className,
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={() => updateQuantityHandler('decrease')}
        disabled={isLoading}
        className="w-12 h-full text-indigo-600 transition-all rounded-lg hover:text-indigo-700 hover:bg-white hover:shadow-sm"
      >
        <Minus className="w-5 h-5" />
      </Button>
      <span className="text-xl font-bold text-center text-indigo-900 select-none min-w-5">
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => updateQuantityHandler('increase')}
        disabled={isLoading}
        className="w-12 h-full text-indigo-600 transition-all rounded-lg hover:text-indigo-700 hover:bg-white hover:shadow-sm"
      >
        <Plus className="w-5 h-5" />
      </Button>
    </div>
  );
}
