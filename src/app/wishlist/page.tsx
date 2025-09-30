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