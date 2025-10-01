import React from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export default function WishlistCard({ product }: { product: Product }) {
  if (!product) return null;

  return (
    <div className="wishlist-card">
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "180px", objectFit: "contain" }}
      />
      <h2>{product.name}</h2>
      <p>${product.price}</p>
    </div>
  );
}
