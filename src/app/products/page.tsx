"use client";
import React from "react";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/api";
import "./products.css";

export default function ProductsPage() {
  const products = getProducts();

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
