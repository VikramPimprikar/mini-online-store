
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const savedUser = localStorage.getItem("user");
  let user: { name?: string; email?: string } = {};

  try {
    if (savedUser) user = JSON.parse(savedUser);
  } catch {
    user = {};
  }

  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
  });

  const [error, setError] = useState("");

  if (cartItems.length === 0) {
    return (
      <main className="min-h-[60vh] bg-slate-50 px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link
          to="/products"
          className="mt-5 inline-block font-semibold text-lime-800 underline"
        >
          Browse products
        </Link>
      </main>
    );
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (Object.values(form).some((value) => !value.trim())) {
      setError("Please fill in every field.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) {
      setError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(form.postalCode)) {
      setError("PIN code must contain exactly 6 digits.");
      return;
    }

    const order = {
      orderNumber: `NOVA-${Date.now()}`,
      customer: form,
      items: cartItems,
      total: cartTotal,
      placedAt: new Date().toLocaleString("en-IN"),
      status: "Order placed",
    };

    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("nova-fit-orders") || "[]"
      );

      if (!Array.isArray(savedOrders)) {
        throw new Error("Invalid order history");
      }

      savedOrders.push(order);

      localStorage.setItem("nova-fit-orders", JSON.stringify(savedOrders));
      localStorage.setItem("nova-fit-last-order", JSON.stringify(order));

      clearCart();
      navigate("/order-confirmation");
    } catch {
      setError("Unable to save your order. Please try again.");
    }
  }

  const fields = [
    { name: "name", label: "Full Name", placeholder: "Enter your full name" },
    { name: "email", label: "Email Address", placeholder: "you@example.com" },
    { name: "phone", label: "Mobile Number", placeholder: "10-digit mobile number" },
    { name: "address", label: "Street Address", placeholder: "House number, street, area" },
    { name: "city", label: "City", placeholder: "Enter your city" },
    { name: "state", label: "State", placeholder: "Enter your state" },
    { name: "postalCode", label: "PIN Code", placeholder: "6-digit PIN code" },
  ];

  return (
    <main className="min-h-[60vh] bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_320px]">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">
            Almost there
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Checkout</h1>
          <p className="mt-2 text-slate-600">Enter your delivery details.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.name}
                className={`block text-sm font-medium ${
                  field.name === "address" ? "sm:col-span-2" : ""
                }`}
              >
                {field.label}
                <input
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-3 font-normal outline-none focus:border-lime-600 focus:ring-2 focus:ring-lime-100"
                />
              </label>
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-950 hover:bg-lime-300"
          >
            Place Order
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">Order Summary</h2>

          <div className="mt-4 space-y-4">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex justify-between gap-4 text-sm">
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-semibold">
                  ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-between border-t pt-4 font-bold">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
