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