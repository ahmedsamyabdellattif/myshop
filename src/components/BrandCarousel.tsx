import Image from "next/image";

const brands = [
  { id: 1, name: "Apple", logo: "/images/brands/apple.png" },
  { id: 2, name: "Nike", logo: "/images/brands/nike.png" },
  { id: 3, name: "Samsung", logo: "/images/brands/samsung.png" },
];

export default function BrandCarousel() {
  return (
    <div className="bg-gray-50 py-6">
      <div className="container mx-auto flex justify-center gap-12 items-center">
        {brands.map((brand) => (
          <div key={brand.id} className="relative w-24 h-12">
            <Image src={brand.logo} alt={brand.name} fill className="object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
