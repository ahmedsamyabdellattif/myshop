import Link from "next/link"

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 text-white">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Welcome to <span className="text-blue-400">MyShop</span>
          </h1>
          <p className="text-gray-200 text-lg mb-8">
            Find the best electronics, fashion, and furniture all in one place.
          </p>
        </section>

        {/* Categories Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full text-center">
          {/* Electronics */}
          <Link
            href="/products"
            className="bg-white/90 p-8 rounded-xl shadow-lg hover:bg-blue-600 hover:text-white transition transform hover:-translate-y-2"
          >
            <h3 className="text-2xl font-bold mb-2">📱 Electronics</h3>
            <p className="text-gray-700 group-hover:text-white">
              Latest gadgets at the best prices.
            </p>
          </Link>

          {/* Fashion */}
          <Link
            href="/products"
            className="bg-white/90 p-8 rounded-xl shadow-lg hover:bg-pink-600 hover:text-white transition transform hover:-translate-y-2"
          >
            <h3 className="text-2xl font-bold mb-2">👗 Fashion</h3>
            <p className="text-gray-700 group-hover:text-white">
              Discover the latest fashion trends.
            </p>
          </Link>

          {/* Furniture */}
          <Link
            href="/products"
            className="bg-white/90 p-8 rounded-xl shadow-lg hover:bg-green-600 hover:text-white transition transform hover:-translate-y-2"
          >
            <h3 className="text-2xl font-bold mb-2">🛋️ Furniture</h3>
            <p className="text-gray-700 group-hover:text-white">
              Unique furniture for every style.
            </p>
          </Link>
        </section>
      </div>
    </main>
  )
}