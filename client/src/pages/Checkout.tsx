import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState({
    name: user.name || "", email: user.email || "",
    phone: user.phone || "", address: user.address || "",
    city: "", state: "", postalCode: "",
  });
  const [payment, setPayment] = useState("COD");
  const [upi, setUpi] = useState("");
  const [card, setCard] = useState("");
  const [error, setError] = useState("");

  const fields = [
    ["name", "Full Name"], ["email", "Email"],
    ["phone", "Mobile"], ["address", "Address"],
    ["city", "City"], ["state", "State"], ["postalCode", "PIN Code"],
  ];

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (Object.values(form).some(v => !v.trim())) return setError("Fill in every field.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError("Invalid email.");
    if (!/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) return setError("Invalid mobile number.");
    if (!/^\d{6}$/.test(form.postalCode)) return setError("PIN must contain 6 digits.");
    if (payment === "UPI" && !upi.trim()) return setError("Enter your UPI ID.");
    if (payment === "Card" && !/^\d{12,19}$/.test(card)) return setError("Enter a valid card number.");

    const order = {
      orderNumber: `NOVA-${Date.now()}`, customer: form,
      items: cartItems, total: cartTotal, payment,
      placedAt: new Date().toLocaleString("en-IN"), status: "Order placed",
    };
    try {
      const orders = JSON.parse(localStorage.getItem("nova-fit-orders") || "[]");
      if (!Array.isArray(orders)) throw new Error();
      orders.push(order);
      localStorage.setItem("nova-fit-orders", JSON.stringify(orders));
      localStorage.setItem("nova-fit-last-order", JSON.stringify(order));
      clearCart();
      navigate("/order-confirmation");
    } catch {
      setError("Unable to save order. Try again.");
    }
  }

  if (!cartItems.length) return <main className="p-12 text-center">
    <h1 className="text-2xl font-bold">Your cart is empty</h1>
    <Link to="/products" className="underline">Browse products</Link>
  </main>;

  return <main className="min-h-screen bg-slate-50 p-4 sm:p-8">
    <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6">
        <h1 className="mb-5 text-3xl font-bold">Checkout</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(([name, label]) => <label key={name} className="text-sm font-medium">
            {label}<input required value={form[name as keyof typeof form]}
              onChange={e => setForm({ ...form, [name]: e.target.value })}
              className="mt-1 w-full rounded-lg border p-3" />
          </label>)}
        </div>
        <h2 className="mt-6 font-bold">Payment Method</h2>
        {["COD", "UPI", "Card"].map(m => <label key={m} className="mt-3 flex gap-3 rounded-lg border p-3">
          <input type="radio" name="payment" checked={payment === m} onChange={() => setPayment(m)} />
          {m === "COD" ? "Cash on Delivery" : m}
        </label>)}
        {payment !== "COD" && <input required
          placeholder={payment === "UPI" ? "Enter UPI ID" : "Enter card number"}
          value={payment === "UPI" ? upi : card}
          maxLength={payment === "Card" ? 19 : undefined}
          onChange={e => payment === "UPI" ? setUpi(e.target.value) : setCard(e.target.value.replace(/\D/g, "").slice(0, 19))}
          className="mt-3 w-full rounded-lg border p-3" />}
        <p className="mt-3 text-sm text-slate-500">Demo only. No real payment is processed.</p>
        {error && <p role="alert" className="mt-3 text-red-600">{error}</p>}
        <button className="mt-5 w-full rounded-lg bg-lime-400 p-3 font-bold">
          Place Order · ₹{cartTotal.toLocaleString("en-IN")}
        </button>
      </form>
      <aside className="h-fit rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold">Order Summary</h2>
        {cartItems.map(({ product, quantity }) => <div key={product.id} className="flex justify-between py-3 text-sm">
          <span>{product.name} × {quantity}</span><span>₹{product.price * quantity}</span>
        </div>)}
        <div className="flex justify-between border-t pt-4 font-bold">
          <span>Total</span><span>₹{cartTotal.toLocaleString("en-IN")}</span>
        </div>
      </aside>
    </div>
  </main>;
};

export default Checkout;
