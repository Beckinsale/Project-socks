export interface AddToCartButtonProps {
  sockId: number | null;
  initialQuantity?: number;
  onQuantityChange?: (newQuantity: number) => void;
  price: number;
  onCreateSock?: () => Promise<number | null>;
  className?: string;
  children?: React.ReactNode;
}

export interface AddToFavoritesProps {
  isFavoriteLoading: boolean;
  isFavorite: boolean;
  favoriteHandler: () => Promise<number | string | void>;
  className?: string;
  children?: React.ReactNode;
}

export interface ShareProps {
  className?: string;
  children?: React.ReactNode;
}
