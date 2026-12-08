import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api";
import type { Product } from "../types";
import GymEquipment from "../components/categories/GymEquipment";
import FitnessAccessories from "../components/categories/FitnessAccessories";
import YogaRecovery from "../components/categories/YogaRecovery";
import SportsGear from "../components/categories/SportsGear";

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data.slice(0, 4)))
      .catch(() => setError("Unable to load products."))
      .finally(() => setLoading(false));
  }, []);

  const features = [
    ["Train Better", "Gear for your workouts.", "photo-1534438327276-14e5300c3a48"],
    ["Shop Smarter", "Find your fitness essentials.", "photo-1517836357463-d25dfeac3438"],
    ["Play Stronger", "Ready for every challenge.", "photo-1518611012118-696072aa579a"],
  ];

  return (
    <main>
      <section className="grid items-center gap-8 bg-gray-900 p-8 text-white sm:p-12 lg:min-h-[480px] lg:grid-cols-2">
        <div>
          <p className="font-bold text-lime-400">NOVAFIT | PERFORMANCE GEAR</p>
          <h1 className="my-6 text-5xl font-black sm:text-7xl">
            BUILT TO <span className="text-lime-400">MOVE.</span>
          </h1>
          <p className="max-w-md text-lg leading-8 text-gray-300">
            Quality gear to train harder, recover better, and perform at your best.
          </p>
          <Link to="/products" className="mt-6 inline-block rounded bg-lime-400 p-4 font-bold text-black">
            Shop Collection →
          </Link>
        </div>
        <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=80"
          alt="Modern gym equipment" className="h-80 w-full rounded-xl object-cover sm:h-96" />
      </section>

      <section className="grid gap-6 bg-gray-100 p-8 sm:grid-cols-3 sm:p-12">
        {features.map(([title, text, image]) => (
          <div key={title} className="overflow-hidden rounded-xl bg-white shadow">
            <img src={`https://images.unsplash.com/${image}?w=700&q=80`}
              alt={title} loading="lazy" className="h-56 w-full object-cover" />
            <div className="border-b-4 border-lime-400 p-5">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-2 text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-6 p-8 sm:p-12">
        <div>
          <p className="font-bold text-lime-700">FIND YOUR FIT</p>
          <h2 className="text-3xl font-black sm:text-4xl">Shop by Category</h2>
          <p className="mt-2 text-gray-500">Find gear for your next move.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <GymEquipment />
          <FitnessAccessories />
          <YogaRecovery />
          <SportsGear />
        </div>
      </section>

      <section className="space-y-6 bg-gray-50 p-8 sm:p-12">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-3xl font-black">Featured Gear</h2>
          <Link to="/products" className="font-bold text-lime-700">View All →</Link>
        </div>

        {loading ? <p>Loading products...</p> : error ? <p role="alert">{error}</p> :
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(p => (
              <Link key={p.id} to={`/products/${p.id}`}
                className="overflow-hidden rounded-xl border bg-white hover:shadow-lg">
                <img src={p.image} alt={p.name} loading="lazy"
                  className="h-48 w-full object-cover" />
                <div className="p-4">
                  <p className="text-sm text-gray-500">{p.category}</p>
                  <h3 className="font-bold">{p.name}</h3>
                  <p className="mt-2 font-bold text-lime-700">
                    ₹{p.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>}
      </section>

      <section className="bg-lime-400 px-6 py-16 text-center sm:py-20">
        <h2 className="text-3xl font-black sm:text-5xl">READY FOR MORE?</h2>
        <p className="my-4">Your next goal starts with the right gear.</p>
        <Link to="/products" className="inline-block rounded bg-gray-900 p-4 font-bold text-white">
          Explore Products →
        </Link>
      </section>
    </main>
  );
}

export default Home;
