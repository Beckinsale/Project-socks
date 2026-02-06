import { useState, useEffect } from 'react';
import { Minus, Plus, Loader2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import $api from '../../../shared/axios.instance';
import { toast } from 'sonner';

export default function AddToCart({
  sockId: initialSockId,
  name,
  price,
  colorId,
  patternId,
  pictureId,
  initialQuantity = 0,
  onQuantityChange,
  className,
  children,
  ...props
}: any) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [activeSockId, setActiveSockId] = useState<number | null>(
    initialSockId || null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const checkStatus = async () => {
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
              s.colorId === colorId &&
              (s.patternId || null) === (patternId || null) &&
              (s.pictureId || null) === (pictureId || null)
            );
          });
          if (matchingSock) foundSockId = matchingSock.id;
        }

        setActiveSockId(foundSockId);

        if (foundSockId && cartOrders && cartOrders.length > 0) {
          const allCartSocks = cartOrders.flatMap(
            (order: any) => order.customSocks || [],
          );
          const cartItem = allCartSocks.find(
            (s: any) => (s.CustomSocks?.id || s.id) === foundSockId,
          );

          const newQty = cartItem ? cartItem.quantity : 0;
          setQuantity(newQty);
          onQuantityChange?.(newQty);
        } else {
          setQuantity(0);
          onQuantityChange?.(0);
        }
      } catch (error) {
        console.error('Ошибка проверки статуса:', error);
      }
    };

    checkStatus();
  }, [initialSockId, colorId, patternId, pictureId]);

  const addToCartHandler = async () => {
    setIsLoading(true);
    try {
      let finalName = name;
      if (!finalName) {
        const socksResponse = await $api.get('/socks');
        const count = socksResponse.data.data.length;
        finalName = `Носок ID #${count + 1}`;
      }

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
            onQuantityChange?.(matchingSock.quantity);
          }
        }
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
          onQuantityChange?.(0);
          toast.info('Удалено из корзины');
        }
      } else {
        const response = await $api.put(`/orders/cart/items/${activeSockId}`, {
          action,
        });
        if (response.status === 200) {
          const newQty = action === 'increase' ? quantity + 1 : quantity - 1;
          setQuantity(newQty);
          onQuantityChange?.(newQty);
        }
      }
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
          'w-full sm:flex-1 h-14 text-lg font-semibold rounded-xl',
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
        'w-full sm:flex-1 h-14 flex items-center justify-between p-1',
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
        {!isLoading && quantity}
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
