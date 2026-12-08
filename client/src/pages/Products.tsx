import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import { getProducts } from "../api";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("all");
  const [rating, setRating] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "all";

  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch(() => setError("Unable to load products."))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map(p => p.category))].sort();
  const getRating = (id: number) => 3.5 + ((id * 7) % 16) / 10;

  const filtered = products.filter(p => {
    const matchesCategory = category === "all" || p.category === category;
    const matchesSearch = `${p.name} ${p.category}`
      .toLowerCase().includes(search.toLowerCase());

    const matchesPrice = price === "all" ||
      (price === "under500" && p.price < 500) ||
      (price === "500-1000" && p.price >= 500 && p.price <= 1000) ||
      (price === "1000-2500" && p.price > 1000 && p.price <= 2500) ||
      (price === "above2500" && p.price > 2500);

    const matchesRating = rating === "all" ||
      getRating(p.id) >= Number(rating);

    return matchesCategory && matchesSearch && matchesPrice && matchesRating;
  });

  const quantity = (id: number) =>
    cartItems.find(item => item.product.id === id)?.quantity || 0;

  if (loading) return <p className="p-10 text-center">Loading...</p>;
  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex justify-between">
        <h1 className="text-3xl font-bold">
          {category === "all" ? "Our Products" : category}
        </h1>
        {category !== "all" &&
          <button onClick={() => setParams({})} className="underline">
            View All
          </button>}
      </div>

      <input value={search} onChange={e => setSearch(e.target.value)}
        placeholder="Search products..." className="mb-4 w-full rounded-lg border p-3" />

      <div className="mb-8 flex flex-wrap gap-3">
        <select value={category}
          onChange={e => setParams(e.target.value === "all" ? {} : { category: e.target.value })}
          className="rounded-lg border p-3">
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select value={price} onChange={e => setPrice(e.target.value)}
          className="rounded-lg border p-3">
          <option value="all">All Prices</option>
          <option value="under500">Under ₹500</option>
          <option value="500-1000">₹500–₹1,000</option>
          <option value="1000-2500">₹1,001–₹2,500</option>
          <option value="above2500">Above ₹2,500</option>
        </select>

        <select value={rating} onChange={e => setRating(e.target.value)}
          className="rounded-lg border p-3">
          <option value="all">All Ratings</option>
          <option value="4">4★ and above</option>
          <option value="3">3★ and above</option>
          <option value="2">2★ and above</option>
        </select>
        <span className="self-center text-sm text-gray-500">
          {filtered.length} products
        </span>
      </div>

      {filtered.length === 0 ? <p className="py-10 text-center">No products found.</p> :
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map(p => {
            const qty = quantity(p.id);
            const stars = getRating(p.id);

            return <div key={p.id} className="rounded-xl border p-4 shadow-sm">
              <Link to={`/products/${p.id}`}>
                <img src={p.image} alt={p.name}
                  className="h-48 w-full rounded-lg object-cover" />
              </Link>

              <div className="mt-3 flex justify-between gap-2">
                <Link to={`/products/${p.id}`} className="font-semibold hover:underline">
                  {p.name}
                </Link>
                <button onClick={() => toggleWishlist(p)} className="text-2xl text-red-500">
                  {isWishlisted(p.id) ? "♥" : "♡"}
                </button>
              </div>

              <p className="my-2 text-gray-600">{p.category}</p>
              <p className="font-bold">₹{p.price}</p>
              <p className="my-2 text-amber-500">
                {"★".repeat(Math.round(stars))}{"☆".repeat(5 - Math.round(stars))}
                <span className="ml-1 text-gray-600">{stars.toFixed(1)}</span>
              </p>
              <p className={`mb-3 text-sm ${p.stock > 0 ? "text-green-600" : "text-red-600"}`}>
                {p.stock > 0 ? `${p.stock} in stock` : "Out of Stock"}
              </p>

              {qty === 0 ? <button onClick={() => addToCart(p)}
                disabled={p.stock <= 0}
                className="w-full rounded bg-black px-4 py-2 text-white disabled:bg-gray-400">
                {p.stock <= 0 ? "Out of Stock" : "Add to Cart"}
              </button> : <div className="flex justify-center gap-4">
                <button onClick={() => qty === 1 ? removeFromCart(p.id) : updateQuantity(p.id, qty - 1)}
                  className="border px-3">−</button>
                {qty}
                <button onClick={() => updateQuantity(p.id, qty + 1)}
                  disabled={qty >= p.stock} className="border px-3 disabled:opacity-40">+</button>
              </div>}
            </div>;
          })}
        </div>}
    </main>
  );
}

export default Products;
