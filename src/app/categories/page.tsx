"use client";
import React, { useEffect, useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import { getProducts, getCategories } from "@/lib/api";

import "./categories.css";


interface Category {
  id: number;
  name: string;
  image: string;
}

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const data = getCategories(); // لو synchronous
    setCategories(data);
  }, []);

  return (
    <div className="categories-container">
      <h1 className="categories-title">الأقسام</h1>
      <div className="categories-grid">
        {categories.map(c => (
          <CategoryCard key={c.id} category={c} />
        ))}
      </div>
    </div>
  );
}
