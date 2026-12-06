
import { Link } from "react-router-dom";
import { useCart } from "../CartContext";
import ProductImage from "../components/ProductImage";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartCount, cartTotal } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-slate-900">
            Shopping Cart
          </h1>
          <Link to="/products" className="text-sm font-semibold text-lime-700 hover:underline">
            Continue Shopping
          </Link>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <p className="text-lg text-slate-600">Your cart is empty.</p>
            <Link to="/products" className="mt-4 inline-block rounded-lg bg-lime-400 px-5 py-3 font-bold">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <section className="rounded-xl border bg-white p-5">
              <p className="mb-4 text-sm text-slate-500">
                {cartCount} {cartCount === 1 ? "item" : "items"} in your cart
              </p>

              {cartItems.map((item) => (
                <div key={item.product.id} className="flex flex-wrap gap-4 border-t py-5">
                  <Link to={`/products/${item.product.id}`}>
                    <ProductImage
                      image={item.product.image}
                      name={item.product.name}
                      className="h-24 w-24 rounded-lg"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${item.product.id}`}
                      className="font-semibold text-slate-900 hover:text-lime-700"
                    >
                      {item.product.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      ₹{item.product.price.toLocaleString("en-IN")} each
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="rounded border px-3 py-1 disabled:opacity-40"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.product.name}`}
                        disabled={item.quantity >= item.product.stock}
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="rounded border px-3 py-1 disabled:opacity-40"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-sm font-medium text-red-600 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-slate-500">Subtotal</p>
                    <p className="font-bold">
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </section>

            <aside className="h-fit rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="mt-5 flex justify-between text-slate-600">
                <span>Items ({cartCount})</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>

              <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>

              <p className="mt-2 text-xs text-slate-500">
                Delivery charges, if any, are calculated at checkout.
              </p>

              <Link
                to="/checkout"
                className="mt-6 block rounded-lg bg-lime-400 py-3 text-center font-bold text-slate-950 hover:bg-lime-300"
              >
                Proceed to Checkout
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
