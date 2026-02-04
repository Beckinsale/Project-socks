export interface Color {
  id: number;
  hex: string;
  name: string;
  default: boolean;
}

export interface Pattern {
  id: number;
  name: string;
  childNodeId: number | null;
}

export interface Picture {
  id: number;
  name: string;
  path: string;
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