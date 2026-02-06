import { Heart, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AddToFavoritesProps } from '../../types/buttons';

export default function AddToFavorites({
  isFavoriteLoading,
  isFavorite,
  favoriteHandler,
  className,
  children,
  ...props
}: AddToFavoritesProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        'h-14 flex-1 rounded-xl border-gray-200',
        isFavorite &&
          'text-red-500 bg-red-50 border-red-200 hover:text-red-500',
      )}
      onClick={favoriteHandler}
      {...props}
    >
      {isFavoriteLoading ? (
        <Loader2 className="animate-spin" />
      ) : (
        <Heart className={cn('w-5 h-5', isFavorite && 'fill-current ')} />
      )}
      {isFavorite ? (
        <span className="ml-2 sm:w-26">В избранном</span>
      ) : (
        <span className="ml-2 sm:w-26">В избранное</span>
      )}
    </Button>
  );
}
