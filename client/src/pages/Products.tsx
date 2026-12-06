
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  useEffect(() => {
    fetch("http://localhost:4000/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load products");
        return response.json();
      })
      .then((data: Product[]) => setProducts(data))
      .catch(() => setError("Unable to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  function getQuantity(id: number) {
    return cartItems.find((item) => item.product.id === id)?.quantity || 0;
  }

  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  if (loading) return <p className="p-10 text-center">Loading products...</p>;

  if (error) {
    return <p className="p-10 text-center text-red-600">{error}</p>;
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">
          {category || "Our Products"}
        </h1>

        {category && (
          <Link
            to="/products"
            className="rounded border px-4 py-2 hover:bg-gray-100"
          >
            View All Products
          </Link>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <p className="py-10 text-center text-gray-600">
          No products found in this category.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => {
            const quantity = getQuantity(product.id);

            return (
              <div key={product.id} className="rounded-xl border p-4 shadow-sm">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full rounded-lg object-cover"
                  />
                </Link>

                <div className="mt-3 flex items-start justify-between gap-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="font-semibold hover:underline"
                  >
                    {product.name}
                  </Link>

                  <button
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      isWishlisted(product.id)
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    className="text-2xl text-red-500"
                  >
                    {isWishlisted(product.id) ? "♥" : "♡"}
                  </button>
                </div>

                <p className="my-2 text-gray-600">{product.category}</p>
                <p className="mb-3 font-bold">₹{product.price}</p>

                {quantity === 0 ? (
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock <= 0}
                    className="w-full rounded bg-black px-4 py-2 text-white disabled:bg-gray-400"
                  >
                    {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-4">
                    <button
                      onClick={() =>
                        quantity === 1
                          ? removeFromCart(product.id)
                          : updateQuantity(product.id, quantity - 1)
                      }
                      className="rounded border px-3 py-1"
                    >
                      −
                    </button>

                    <span>{quantity}</span>

                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="rounded border px-3 py-1 disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Products;
