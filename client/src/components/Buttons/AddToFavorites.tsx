import { Heart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AddToFavoritesProps } from '../../types/buttons';

export default function AddToFavorites({
  isFavoriteLoading,
  isFavorite,
  favoriteHandler,
  isBadge = false,
  className,
  children,
  ...props
}: AddToFavoritesProps) {
  if (isBadge) {
    return (
      <Heart
        className={cn(
          'w-6 h-6 absolute top-3 right-3 z-20 cursor-pointer select-none',
          isFavorite &&
            'text-red-500 bg-red-50 border-red-200 hover:text-red-500 fill-current',
        )}
        onClick={favoriteHandler}
        {...props}
      />
    );
  }

  return (
    <Button
      variant="outline"
      className={cn(
        'flex shrink-0 h-14 w-full sm:w-14 rounded-xl border-gray-200 select-none text-md',
        isFavorite &&
          'text-red-500 bg-red-50 border-red-200 hover:text-red-500',
      )}
      onClick={favoriteHandler}
      {...props}
    >
      {isFavoriteLoading ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Heart className={cn('w-5 h-5', isFavorite && 'fill-current')} />
      )}
      {isFavorite ? (
        <span className="ml-2 sm:hidden">В избранном</span>
      ) : (
        <span className="ml-2 sm:hidden">В избранное</span>
      )}
    </Button>
  );
}
