// src/lib/api.ts
import { Product, Category } from "./types";

const categoriesList: Category[] = [
  { id: 1, name: "Electronics", image: "/images/electronics.jpg" },
  { id: 2, name: "Fashion", image: "/images/fashion.jpg" },
  { id: 3, name: "Gaming", image: "/images/gaming.jpg" },
  { id: 4, name: "Accessories", image: "/images/accessories.jpg" },
];

export function getCategories(): Category[] {
  return categoriesList;
}

const productImages = [
  "Cam",
  "iPhone15",
  "Laptop1",
  "Laptop2",
  "PlayStation",
  "PlayStation5",
  "Shoes",
  "Shoes2",
  "Headphone",
];

const productsList: Product[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: 50 + i * 10,
  image: `/images/${productImages[i % productImages.length]}.jpg`,
  category: categoriesList[i % categoriesList.length].name,
}));

export function getProducts(): Product[] {
  return productsList;
}

// دالة جديدة لإرجاع منتج بالـ id
export function getProductById(id: number): Product {
  const product = productsList.find((p) => p.id === id);
  if (!product) throw new Error("Product not found");
  return product;
}

export type { Product, Category };
