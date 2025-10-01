<<<<<<< HEAD
'use client'
import React, { useEffect, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import { Product } from '@/lib/types'


export default function WishlistPage(){
const [items, setItems] = useState<Product[]>([])
useEffect(()=>{
try{
const stored: number[] = JSON.parse(localStorage.getItem('wishlist') || '[]')
const products = stored.map(id => ({ id, name: `منتج ${id}`, price: id * 25 }))
setItems(products)
}catch(e){ setItems([]) }
},[])


if(items.length === 0) return <div>لا توجد عناصر في القائمة المفضلة</div>


return (
<div className="grid grid-cols-3 gap-4">
{items.map(p => <ProductCard key={p.id} product={p} />)}
</div>
)
}
=======
"use client";

import React, { useEffect, useState } from "react";
import WishlistCard from "@/components/WishlistCard";
import { getProducts, Product } from "@/lib/api";

import "./wishlist.css";

// هنا نفترض أن الـ wishlist يحتوي على ids معينة
const wishlistIds = [2, 4, 7]; // مثال: ids للمنتجات المفضلة

export default function WishlistPage() {
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);

  useEffect(() => {
    const allProducts = getProducts(); // جلب جميع المنتجات
    const filtered = allProducts.filter((p) => wishlistIds.includes(p.id));
    setWishlistProducts(filtered);
  }, []);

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
>>>>>>> a9c00fe (first commit)
