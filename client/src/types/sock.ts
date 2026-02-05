export interface Color {
  id: number;
  code: string;
  name: string;
  default?: boolean;
}

export interface Pattern {
  id: number;
  name: string;
  childNodeId?: number | null;
  filename: string;
}

export interface Picture {
  id: number;
  name: string;
  filename: string;
}

export interface Data {
  colors: Color[];
  patterns: Pattern[];
  pictures: Picture[];
}

export interface CustomSock {
  id?: number;
  name: string;
  price: number;
  colorId: number | null;
  patternId: number | null;
  pictureId: number | null;
  quantity?: number;
}

export interface ColorFilterProps {
  isColor: Color | null;
  setIsColor: (color: Color) => void;
  colors: Color[];
}

export interface PatternFilterProps {
  isPattern: Pattern | null;
  setisPattern: (pattern: Pattern | null) => void;
  patterns: Pattern[];
}

export interface PictureFilterProps {
  isPicture: Picture | null;
  setisPicture: (picture: Picture | null) => void;
  pictures: Picture[];
}

export interface AddToCartButtonProps {
  sockId: number | null;
  initialQuantity?: number;
  onQuantityChange?: (newQuantity: number) => void;
  price: number;
  onCreateSock?: () => Promise<number | null>;
}

export interface FavoriteItem {
  id: number;
  customSockId: number;
  customSock: {
    id: number;
    name: string;
    price: string;
    quantity: number;
    colorId: number;
    patternId: number | null;
    pictureId: number | null;
    color: {
      name: string;
      code: string;
    };
    pattern: {
      name: string;
      filename: string;
    } | null;
    picture: {
      name: string;
      filename: string | null;
    } | null;
  };
}

export interface ProfilePage {}
