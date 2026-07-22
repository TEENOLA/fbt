export type MenuCategory =
  | "Small Chops"
  | "Rice"
  | "Grills"
  | "Seafood"
  | "Drinks"
  | "Desserts";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  spiceLevel: 0 | 1 | 2 | 3;
  popular?: boolean;
  image: string;
}

export interface CateringPackage {
  id: string;
  name: string;
  startingPrice: string;
  description: string;
  service: string;
}

export interface Review {
  id: string;
  name: string;
  rotationDeg: number;
  text: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
