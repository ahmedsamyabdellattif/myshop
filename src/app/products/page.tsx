<<<<<<< HEAD
import React from 'react'
import { getProductById } from '@/lib/api'
import { notFound } from 'next/navigation'


interface Props { params: { id: string } }


export default function ProductPage({ params }: Props){
const id = parseInt(params.id, 10)
let product
try { product = getProductById(id) } catch { return notFound() }


return (
<div className="max-w-2xl mx-auto">
<div className="border rounded p-6">
<img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded mb-4" />
<h1 className="text-2xl font-bold">{product.name}</h1>
<p className="mt-2 text-gray-700">{product.price} SAR</p>
</div>
</div>
)
}
=======
"use client";
import React from "react";
import ProductCard, { Product } from "@/components/ProductCard";
import "./products.css";

// أسماء الصور التسعة
const imageNames = [
  "Cam",
  "iPhone15",
  "Laptop1",
  "Laptop2",
  "PlayStation",
  "PlayStation5",
  "shose",
  "shose2",
  "headphone",
];

// إنشاء 30 منتج مع تكرار الصور
const products: Product[] = Array.from({ length: 100 }, (_, i) => {
  const imgIndex = i % imageNames.length; // يكرر الصور التسعة
  return {
    id: i + 1,
    name: `Product ${i + 1}`,
    price: Math.floor(Math.random() * 2000) + 50, // سعر عشوائي
    image: `/images/${imageNames[imgIndex]}.jpg`,
  };
});

export default function ProductsPage() {
  return (
    <div className="products-container">
      <h1 className="products-title">All Products</h1>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
>>>>>>> a9c00fe (first commit)
