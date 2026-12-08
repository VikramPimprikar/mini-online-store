import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api";
import { useCart } from "../CartContext";
import type { Product } from "../types";
import ProductImage from "../components/ProductImage";

function ProductDetails() {
  const { id } = useParams();
  const { cartItems, addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError("Invalid product ID");
      setLoading(false);
      return;
    }

    getProductById(id)
      .then(setProduct)
      .catch(() => setError("Unable to load product."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-8">Loading product...</p>;

  if (error || !product) {
    return (
      <div className="p-8">
        <p className="text-red-600">{error || "Product not found"}</p>
        <Link to="/products" className="underline">Back to products</Link>
      </div>
    );
  }

  const item = cartItems.find(i => i.product.id === product.id);
  const maxStock = item ? item.quantity >= product.stock : false;
  const rating = 3.5 + ((product.id * 7) % 16) / 10;

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
      <Link to="/products" className="font-medium text-slate-600 hover:text-black">
        ← Back to products
      </Link>

      <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
        <ProductImage image={product.image} name={product.name}
          className="aspect-square w-full rounded-2xl" />

        <div className="self-center">
          <p className="text-sm font-semibold uppercase text-lime-700">
            {product.category}
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{product.name}</h1>
          <p className="mt-5 leading-7 text-slate-600">{product.description}</p>

          <p className="mt-4 text-amber-500">
            {"★".repeat(Math.round(rating))}
            {"☆".repeat(5 - Math.round(rating))}
            <span className="ml-2 text-slate-600">{rating.toFixed(1)}</span>
          </p>

          <p className="mt-4 text-2xl font-bold">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          <p className="mt-3 text-sm text-slate-600">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of Stock"}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button disabled={product.stock <= 0 || maxStock}
              onClick={() => addToCart(product)}
              className="rounded-lg bg-lime-400 px-6 py-3 font-semibold
                text-slate-950 hover:bg-lime-300 disabled:bg-slate-300">
              {product.stock <= 0 ? "Out of Stock" :
                maxStock ? "Max Stock in Cart" : "Add to Cart"}
            </button>

            {item && <Link to="/cart" className="text-sm font-semibold text-lime-700">
              {item.quantity} in cart — View Cart →
            </Link>}
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
