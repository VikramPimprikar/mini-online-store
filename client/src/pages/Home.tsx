
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../api";
import type { Product } from "../types";

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    getProducts()
      .then((products) => setFeaturedProducts(products.slice(0, 4)))
      .catch((error) => {
        console.error("Could not load featured products:", error);
      });
  }, []);

  const categories = [
    {
      name: "Gym Equipment",
      description: "Build your strength",
      icon: "🏋️",
    },
    {
      name: "Fitness Accessories",
      description: "Upgrade your workouts",
      icon: "💪",
    },
    {
      name: "Yoga & Recovery",
      description: "Restore and recharge",
      icon: "🧘",
    },
    {
      name: "Sports Gear",
      description: "Play with confidence",
      icon: "⚽",
    },
  ];

  return (
    <main className="bg-white text-slate-900">
      {/* Hero section */}
      <section className="overflow-hidden bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-lime-400">
              Performance starts here
            </p>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              BUILT TO MOVE.
              <span className="mt-2 block text-lime-400">
                READY FOR MORE.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">
              Discover the gear that keeps you moving.
              From strength training to recovery, make every
              workout count with NOVA Fit.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-lg bg-lime-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-lime-300"
              >
                Shop All Products →
              </Link>

              <Link
                to="/about"
                className="rounded-lg border border-slate-600 px-6 py-3.5 font-semibold text-white transition hover:border-white"
              >
                Our Story
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
              <span>✓ Everyday essentials</span>
              <span>✓ Gear for every goal</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-lime-400/10 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85"
              alt="Modern gym with workout equipment"
              className="relative h-72 w-full rounded-2xl object-cover sm:h-96 lg:h-[460px]"
            />
            <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-slate-950/85 px-4 py-3 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-lime-400">
                Your goals. Your pace.
              </p>
              <p className="mt-1 font-bold text-white">
                Make every rep count.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          <div className="py-5 text-center">
            <p className="font-bold">Gear for Every Goal</p>
            <p className="mt-1 text-sm text-slate-500">
              From gym to game day
            </p>
          </div>
          <div className="py-5 text-center">
            <p className="font-bold">Simple Shopping</p>
            <p className="mt-1 text-sm text-slate-500">
              Find what you need faster
            </p>
          </div>
          <div className="py-5 text-center">
            <p className="font-bold">Built Around You</p>
            <p className="mt-1 text-sm text-slate-500">
              Essentials for your routine
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-lime-700">
              Find your fit
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-3 text-slate-600">
              The essentials for your next personal best.
            </p>
          </div>

          <Link
            to="/products"
            className="font-semibold text-slate-900 hover:text-lime-700"
          >
            View all products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              to="/products"
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-lime-400 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-100 text-2xl">
                {category.icon}
              </span>

              <h3 className="mt-5 text-lg font-bold">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {category.description}
              </p>

              <p className="mt-5 text-sm font-bold text-slate-900 transition group-hover:text-lime-700">
                Explore category →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-lime-700">
                Picked for your routine
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Featured Gear
              </h2>
            </div>

            <Link
              to="/products"
              className="font-semibold text-slate-900 hover:text-lime-700"
            >
              Shop the collection →
            </Link>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-52 items-center justify-center bg-slate-100 p-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-medium text-slate-500">
                      {product.category}
                    </p>

                    <h3 className="mt-2 line-clamp-2 min-h-12 font-bold">
                      {product.name}
                    </h3>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="text-lg font-black">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>

                      <span
                        className={`text-xs font-semibold ${
                          product.stock > 0
                            ? "text-green-700"
                            : "text-red-600"
                        }`}
                      >
                        {product.stock > 0 ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>

                    <p className="mt-4 border-t border-slate-100 pt-3 text-sm font-semibold text-slate-700 group-hover:text-lime-700">
                      View details →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
              Featured products are currently unavailable.
              Visit the shop to browse the catalogue.
            </p>
          )}
        </div>
      </section>

      {/* Closing banner */}
      <section className="px-5 py-16 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl bg-lime-400 p-8 sm:p-10 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-slate-800">
              Your next chapter starts now
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Find your next favourite.
            </h2>
            <p className="mt-3 max-w-xl text-slate-800">
              Explore the collection and find the gear that
              fits your goals.
            </p>
          </div>

          <Link
            to="/products"
            className="shrink-0 rounded-lg bg-slate-950 px-6 py-3.5 font-bold text-white transition hover:bg-slate-800"
          >
            Start Shopping →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
