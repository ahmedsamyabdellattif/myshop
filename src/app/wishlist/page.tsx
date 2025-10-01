"use client";
import React, { useEffect, useState } from "react";
import WishlistCard from "@/components/WishlistCard";
import { getProducts, Product } from "@/lib/api";
import "./wishlist.css";

// هنا ممكن نخلي الـ wishlist ديناميكي، أو ثابت مؤقتًا
const wishlistIds = [2, 4, 7];

export default function WishlistPage() {
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);

  useEffect(() => {
    const allProducts = getProducts();
    const filtered = allProducts.filter((p) => wishlistIds.includes(p.id));
    setWishlistProducts(filtered);
  }, []);

  if (wishlistProducts.length === 0) {
    return <div className="text-center mt-6">لا توجد عناصر في القائمة المفضلة</div>;
  }

  return (
    <div className="wishlist-container">
      <h1 className="wishlist-title">My Wishlist</h1>
      <div className="wishlist-grid">
        {wishlistProducts.map((product) => (
          <WishlistCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
