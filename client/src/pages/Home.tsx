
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

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data.slice(0, 4)))
      .catch(console.error);
  }, []);

  const features = [
    ["Train Better", "Gear designed for your workouts.", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80"],
    ["Shop Smarter", "Find your fitness essentials.", "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80"],
    ["Play Stronger", "Be ready for every challenge.", "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80"]
  ];

  return (
    <main>
      <section className="grid gap-6 bg-gray-900 p-6 text-white md:grid-cols-2">
        <div>
          <p className="font-bold text-lime-400">NOVAFIT | Performance Gear</p>
          <h1 className="my-4 text-4xl font-bold">
            BUILT TO <span className="text-lime-400">MOVE.</span>
          </h1>
          <p>Quality gear to help you train harder, recover better, and perform at your best.</p>
          <Link to="/products" className="mt-4 inline-block bg-lime-400 p-3 font-bold text-black">
            Shop Collection →
          </Link>
        </div>

        <div className="relative">
          <img src={features[0][2].replace("w=500", "w=1000")} alt="Gym equipment" className="h-80 w-full object-cover" />
          <div className="absolute bottom-0 bg-black/60 p-4">
            <p className="font-bold text-lime-400">YOUR GOALS. YOUR GEAR.</p>
            <h2 className="text-2xl font-bold">Make Every Workout Count.</h2>
            <p>Train with purpose. Move with confidence.</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 bg-gray-100 p-6 sm:grid-cols-3">
        {features.map(([title, text, image]) => (
          <div key={title} className="bg-white">
            <img src={image} alt={title} className="h-48 w-full object-cover" />
            <div className="border-b-2 border-lime-400 p-4">
              <h3 className="font-bold">{title}</h3>
              <p className="text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="p-6">
        <h2 className="text-3xl font-bold">Shop by Category</h2>
        <p className="mb-5 text-gray-500">Find the right gear for your next move.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GymEquipment />
          <FitnessAccessories />
          <YogaRecovery />
          <SportsGear />
        </div>
      </section>

      <section className="bg-gray-50 p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-3xl font-bold">Featured Gear</h2>
          <Link to="/products" className="font-bold text-lime-700">View All →</Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map(p => (
            <Link key={p.id} to={`/products/${p.id}`} className="border bg-white">
              <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <p className="text-sm text-gray-500">{p.category}</p>
                <h3 className="font-bold">{p.name}</h3>
                <p className="mt-2 font-bold text-lime-700">₹{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-lime-400 p-8 text-center">
        <h2 className="text-3xl font-bold">READY FOR MORE?</h2>
        <p className="my-3">Your next goal starts with the right gear.</p>
        <Link to="/products" className="inline-block bg-gray-900 p-3 font-bold text-white">
          Explore Products →
        </Link>
      </section>
    </main>
  );
}

export default Home;
