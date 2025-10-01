// src/lib/types.ts
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string; // اختياري
}

export interface Category {
  id: number;
  name: string;
  image: string;
}
