
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api";
import type { Product } from "../types";
import ProductImage from "../components/ProductImage";

function ProductDetails() {
  const { id } = useParams();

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
      .then((data) => setProduct(data))
      .catch(() => setError("Unable to load this product."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="p-8">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <div className="p-8">
        <p className="text-red-600">
          {error || "Product not found"}
        </p>
        <Link to="/products" className="text-blue-600 underline">
          Back to products
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
      <Link
        to="/products"
        className="font-medium text-slate-600 hover:text-slate-950"
      >
        ← Back to products
      </Link>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <ProductImage
          key={product.id}
          image={product.image}
          name={product.name}
          className="aspect-square w-full rounded-2xl"
        />

        <div className="self-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">
            {product.category}
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          <p className="mt-5 leading-7 text-slate-600">
            {product.description}
          </p>

          <p className="mt-6 text-2xl font-bold text-slate-900">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <p className="mt-3 text-sm text-slate-600">
            Available stock: {product.stock}
          </p>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
