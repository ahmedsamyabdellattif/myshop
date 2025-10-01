"use client";
import Image from "next/image";

type Category = {
  id: number;
  name: string;
  image: string;
};

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition p-4 flex flex-col items-center">
      <div className="relative w-full h-36 mb-3">
        <Image src={category.image} alt={category.name} fill className="object-contain" />
      </div>
      <h3 className="text-lg font-semibold text-center">{category.name}</h3>
    </div>
  );
}
