import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Loader2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import $api from '../../../shared/axios.instance';
import { AddToCartButtonProps } from '../../types/buttons';
import { toast } from 'sonner';

export default function AddToCartButton({
  sockId,
  name,
  price,
  colorId,
  patternId,
  pictureId,
  initialQuantity = 0,
  onQuantityChange,
  onCreateSock,
  className,
  children,
  ...props
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [activeSockId, setActiveSockId] = useState<number | null>(
    sockId || null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkCartStatus = async () => {
      try {
        const response = await $api.get('/orders');
        const cart = response.data.data.find(
          (order: any) => order.status === 'cart',
        );

        if (cart && cart.customSocks) {
          const matchingSock = cart.customSocks.find(
            (s: any) =>
              (sockId && s.id === sockId) ||
              (s.colorId === colorId &&
                s.patternId === (patternId || null) &&
                s.pictureId === (pictureId || null)),
          );

          if (matchingSock) {
            setQuantity(matchingSock.quantity);
            setActiveSockId(matchingSock.id);
            onQuantityChange?.(matchingSock.quantity);
          } else {
            setQuantity(0);
            setActiveSockId(null);
            onQuantityChange?.(0);
          }
        }
      } catch (error) {
        console.error('Ошибка проверки корзины:', error);
      }
    };

    checkCartStatus();
  }, [sockId, colorId, patternId, pictureId]);

  const addToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const payload = {
        name: name || 'Дизайнерский носок',
        price,
        colorId,
        patternId: patternId || null,
        pictureId: pictureId || null,
        quantity: 1,
      };

      const response = await $api.post('/orders/cart', payload);

      if (response.status === 201 || response.status === 200) {
        const cart = response.data.data;
        const matchingSock = cart.customSocks.find(
          (s: any) =>
            s.colorId === colorId &&
            s.patternId === (patternId || null) &&
            s.pictureId === (pictureId || null),
        );

        if (matchingSock) {
          setQuantity(matchingSock.quantity);
          setActiveSockId(matchingSock.id);
          onQuantityChange?.(matchingSock.quantity);
        }
        toast.success('Успешно добавлено в корзину');
      }
    } catch (error: any) {
      console.error('Ошибка добавления в корзину: ', error);
      toast.error('Не удалось добавить в корзину');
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
      if (!activeSockId) return;
      const response = await $api.delete(`/orders/cart/items/${activeSockId}`);

      if (response.status === 204 || response.status === 200) {
        setQuantity(0);
        onQuantityChange?.(0);
        toast.info('Удалено из корзины');
      }
    } catch (error: any) {
      console.error('Ошибка удаления из корзины: ', error);
      toast.error('Не удалось удалить из корзины');
    } finally {
      setIsLoading(false);
    }
  };

  const increaseQuantity = async (): Promise<void> => {
    if (!activeSockId) return;
    setIsLoading(true);
    try {
      const response = await $api.put(`/orders/cart/items/${activeSockId}`, {
        action: 'increase',
      });
      if (response.status === 200) {
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        onQuantityChange?.(newQuantity);
      }
    } catch (error) {
      console.error('Ошибка:', error);
      toast.error('Не удалось увеличить количество');
    } finally {
      setIsLoading(false);
    }
  };

  const decreaseQuantity = async (): Promise<void> => {
    if (!activeSockId) return;
    setIsLoading(true);
    try {
      if (quantity === 1) {
        await delToCart();
        return;
      }

      const response = await $api.put(`/orders/cart/items/${activeSockId}`, {
        action: 'decrease',
      });

      if (response.status === 200) {
        const newQuantity = quantity - 1;
        setQuantity(newQuantity);
        onQuantityChange?.(newQuantity);
      }
    } catch (error) {
      console.error('Ошибка:', error);
      toast.error('Ошибка при обновлении корзины');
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
        onClick={addToCart}
        disabled={isLoading || (!sockId && !onCreateSock)}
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
        'animate-in fade-in zoom-in duration-200',
        className,
      )}
    >
      <Button
        variant="ghost"
        size="icon"
        onClick={decreaseQuantity}
        disabled={isLoading}
        className={cn(
          'w-12 h-full text-indigo-600 transition-all rounded-lg hover:text-indigo-700 hover:bg-white hover:shadow-sm',
        )}
      >
        <Minus className="w-5 h-5" />
      </Button>

      <span className="text-xl font-bold text-center text-indigo-900 select-none min-w-5">
        {!isLoading && quantity}
      </span>

      <Button
        variant="ghost"
        size="icon"
        onClick={increaseQuantity}
        disabled={isLoading}
        className={cn(
          'w-12 h-full text-indigo-600 transition-all rounded-lg hover:text-indigo-700 hover:bg-white hover:shadow-sm',
        )}
      >
        <Plus className="w-5 h-5" />
      </Button>
    </div>
  );
}
