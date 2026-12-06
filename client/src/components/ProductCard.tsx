import { Link } from "react-router-dom";
import type { Product } from "../types";
import { useCart } from "../CartContext";
import ProductImage from "./ProductImage";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const { cartItems, addToCart } = useCart();
  const itemInCart = cartItems.find((item) => item.product.id === product.id);
  const isMaxStock = itemInCart ? itemInCart.quantity >= product.stock : false;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <Link to={`/products/${product.id}`} className="block">
        <ProductImage
          image={product.image}
          name={product.name}
          className="h-52 w-full"
        />

        <div className="p-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-lime-700">
            {product.category}
          </p>

          <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>

          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
            {product.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-xl font-bold text-slate-900">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <span className="text-sm text-slate-500">
              Stock: {product.stock}
            </span>
          </div>

          <p className="mt-4 text-sm font-semibold text-slate-700">
            View product details →
          </p>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <button
          type="button"
          disabled={product.stock <= 0 || isMaxStock}
          onClick={() => addToCart(product)}
          className="w-full rounded-lg bg-lime-400 px-4 py-3 font-semibold text-slate-950 hover:bg-lime-300 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {product.stock <= 0
            ? "Out of Stock"
            : isMaxStock
              ? "Max Stock in Cart"
              : "Add to Cart"}
        </button>

        {itemInCart && (
          <p className="mt-2 text-center text-xs font-medium text-lime-700">
            In cart: {itemInCart.quantity}
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductCard;