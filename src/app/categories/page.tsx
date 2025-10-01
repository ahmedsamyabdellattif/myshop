"use client";
import React, { useEffect, useState } from "react";
import CategoryCard from "@/components/CategoryCard";
import { getCategories } from "@/lib/api";
import { Category } from "@/lib/types";

import "./categories.css";

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const data = getCategories(); // جلب البيانات من api
    setCategories(data);
  }, []);

  return (
    <div className="categories-container">
      <h1 className="categories-title">الأقسام</h1>
      <div className="categories-grid">
        {categories.map((c) => (
          <CategoryCard key={c.id} category={c} />
        ))}
      </div>
    </div>
  );
}
