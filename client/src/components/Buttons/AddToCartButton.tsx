import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Loader2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import $api from '../../../shared/axios.instance';
import { AddToCartButtonProps } from '../../types/buttons';
import { toast } from 'sonner';

export default function AddToCartButton({
  sockId,
  initialQuantity = 0,
  onQuantityChange,
  price,
  onCreateSock,
  className,
  children,
  ...props
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState<number>(initialQuantity);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const addToCart = async (): Promise<void> => {
    setIsLoading(true);
    try {
      let currentSockId = sockId;

      if (!currentSockId && onCreateSock) {
        currentSockId = await onCreateSock();
        if (!currentSockId) {
          setIsLoading(false);
          return;
        }
      }

      const response = await $api.post('/orders', {
        customSocksId: currentSockId,
        totalPrice: price,
        status: 'cart',
      });

      if (response.status === 201 || response.status === 200) {
        const newQuantity = quantity + 1;
        setQuantity(newQuantity);
        onQuantityChange?.(newQuantity);
        toast.success('Товар добавлен в корзину');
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
      if (!sockId) return setIsLoading(false);
      const response = await $api.delete(`/orders/cart/items/${sockId}`);

      if (response.status === 204 || response.status === 200) {
        setQuantity(0);
        onQuantityChange?.(0);
        toast.info('Товар удален из корзины');
      }
    } catch (error: any) {
      console.error('Ошибка удаления из корзины: ', error);
      toast.error('Не удалось удалить товар');
      if (error.response?.status === 404) {
        navigate('/404', { replace: true });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const increaseQuantity = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await $api.put(`/orders/cart/items/${sockId}`, {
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
    setIsLoading(true);
    try {
      if (quantity === 1) {
        await delToCart();
        toast.info('Товар удален из корзины');
        return;
      }

      const response = await $api.put(`/orders/cart/items/${sockId}`, {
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
        {isLoading ? (
          <Loader2 className="w-4 h-4 mx-auto animate-spin" />
        ) : (
          quantity
        )}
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
