export interface AddToCartButtonProps {
  sockId?: number | null;
  name?: string;
  price: number;
  colorId?: number | null;
  patternId?: number | null;
  pictureId?: number | null;
  initialQuantity?: number;
  onQuantityChange?: (newQuantity: number) => void;
  onCreateSock?: () => Promise<number | null>;
  className?: string;
  children?: React.ReactNode;
}

export interface AddToFavoritesProps {
  isFavoriteLoading?: boolean;
  isFavorite: boolean;
  favoriteHandler: () => Promise<number | string | void>;
  isBadge?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export interface ShareProps {
  sockId?: number | null;
  showText?: boolean;
  isBadge?: boolean;
  className?: string;
  children?: React.ReactNode;
}
