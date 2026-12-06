import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api";
import type { Product } from "../types";

import GymEquipment from "../components/categories/GymEquipment";
import FitnessAccessories from "../components/categories/FitnessAccessories";
import YogaRecovery from "../components/categories/YogaRecovery";
import SportsGear from "../components/categories/SportsGear";

const benefits = [
  {
    title: "Gear for Every Goal",
    description: "From gym to game day",
  },
  {
    title: "Simple Shopping",
    description: "Find what you need faster",
  },
  {
    title: "Built Around You",
    description: "Essentials for your routine",
  },
];

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const products = await getProducts();
        setFeaturedProducts(products.slice(0, 4));
      } catch (error) {
        console.error("Failed to load products:", error);
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gray-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-widest text-lime-400">
              Welcome to NOVAFIT
            </p>

            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">
              Gear Up. Move Better. Be Stronger.
            </h1>

            <p className="mt-5 max-w-lg text-gray-300">
              Discover quality fitness equipment and sports essentials
              designed to support every step of your fitness journey.
            </p>

            <Link
              to="/products"
              className="mt-8 inline-block rounded-lg bg-lime-400 px-6 py-3 font-semibold text-gray-900 transition hover:bg-lime-300"
            >
              Shop Now
            </Link>
          </div>

          <div className="flex items-center justify-center">
            <div className="rounded-2xl bg-gray-800 p-10 text-center">
              <span className="text-8xl">🏋️</span>
              <p className="mt-4 text-xl font-bold">Your Fitness Journey</p>
              <p className="mt-2 text-gray-400">
                Starts with the right gear.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-12 sm:grid-cols-3">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="rounded-xl border border-gray-200 p-6 text-center"
          >
            <h3 className="text-lg font-bold text-gray-900">
              {benefit.title}
            </h3>
            <p className="mt-2 text-gray-600">{benefit.description}</p>
          </div>
        ))}
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Shop by Category
          </h2>
          <p className="mt-2 text-gray-600">
            Find the right gear for your workout and lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GymEquipment />
          <FitnessAccessories />
          <YogaRecovery />
          <SportsGear />
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Featured Gear
              </h2>
              <p className="mt-2 text-gray-600">
                Check out some of our fitness essentials.
              </p>
            </div>

            <Link
              to="/products"
              className="shrink-0 font-semibold text-lime-700 hover:text-lime-800"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-48 w-full object-cover"
                />

                <div className="p-4">
                  <p className="text-sm text-gray-500">{product.category}</p>

                  <h3 className="mt-1 font-bold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-lg font-bold text-lime-700">
                    ₹{product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Promotional Banner */}
      <section className="bg-lime-400 px-6 py-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Ready to Level Up Your Fitness?
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-gray-800">
          Explore our collection and find the essentials for your next
          workout.
        </p>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-800"
        >
          Explore Products
        </Link>
      </section>
    </div>
  );
}

export default Home;