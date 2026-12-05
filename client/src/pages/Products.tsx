import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api";
import type { Product } from "../types";
import ProductCard from "../components/ProductCard";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [products, search, category, sortBy]);

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Shop banner */}
      <section className="bg-slate-900 px-5 py-12 text-white sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="font-semibold uppercase tracking-[0.2em] text-lime-400">
              NOVA FIT COLLECTION
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Gear up.
              <span className="text-lime-400"> Get stronger.</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Discover fitness essentials, training equipment, recovery
              products and sports gear to support every step of your journey.
            </p>

            <a
              href="#product-list"
              className="mt-7 inline-block rounded-lg bg-lime-400 px-6 py-3 font-semibold text-slate-950 hover:bg-lime-300"
            >
              Explore Collection ↓
            </a>
          </div>

          <div className="grid w-full max-w-md grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-3xl font-bold text-lime-400">
                {products.length}+
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Products to explore
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="text-3xl font-bold text-lime-400">
                {Math.max(categories.length - 1, 0)}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                Product categories
              </p>
            </div>

            <div className="col-span-2 rounded-xl border border-white/15 bg-white/5 p-5">
              <p className="font-semibold">Your goals. Your gear.</p>
              <p className="mt-1 text-sm text-slate-300">
                Find the right equipment for your next workout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product listing */}
      <section
        id="product-list"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-lime-700">
              Find your fit
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Shop All Products
            </h2>
            <p className="mt-2 text-slate-600">
              Search, compare and choose your fitness essentials.
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {loading
              ? "Loading products..."
              : `${filteredProducts.length} product${filteredProducts.length === 1 ? "" : "s"} found`}
          </p>
        </div>

        {/* Search and sorting */}
        <div className="mt-7 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_220px]">
          <div>
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              placeholder="Try dumbbells, yoga, football..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
            />
          </div>

          <div>
            <label
              htmlFor="product-sort"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Sort by
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Product Name: A–Z</option>
            </select>
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-6">
          <p className="mb-3 text-sm font-semibold text-slate-700">
            Browse by category
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  category === item
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-lime-500 hover:bg-lime-50"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Loading and error states */}
        {loading && (
          <div className="py-20 text-center">
            <p className="text-lg font-semibold text-slate-700">
              Loading your fitness gear...
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Please wait while we fetch the catalogue.
            </p>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-8 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700"
          >
            {error}
            <button
              type="button"
              onClick={() => {
                setLoading(true);
                setError("");
                getProducts()
                  .then(setProducts)
                  .catch(() =>
                    setError("Unable to load products. Please try again.")
                  )
                  .finally(() => setLoading(false));
              }}
              className="ml-3 font-bold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Product cards */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-14 text-center">
            <h3 className="text-xl font-bold text-slate-900">
              No products found
            </h3>
            <p className="mt-2 text-slate-600">
              Try a different search or choose another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
                setSortBy("featured");
              }}
              className="mt-5 rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-950 hover:bg-lime-300"
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="mt-14 rounded-2xl bg-lime-50 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900">
            Build your fitness routine
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            From strength training to recovery and team sports, explore gear
            that helps you stay active and keep progressing.
          </p>
          <Link
            to="/"
            className="mt-4 inline-block font-bold text-slate-900 underline decoration-lime-500 decoration-2 underline-offset-4"
          >
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Products;
