"use client";
import React from "react";
import { useCart } from "@/context/CartContext";

export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "180px", objectFit: "contain" }}
      />
      <h2 className="product-name">{product.name}</h2>
      <p className="product-price">${product.price}</p>

      <button
        className="add-to-cart-btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}
