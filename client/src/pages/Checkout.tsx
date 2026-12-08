import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import "./Checkout.css";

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
    setError("");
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

  if (!cartItems.length) return (
    <main className="empty-cart">
      <h1>Your cart is empty</h1>
      <Link to="/products">Browse products</Link>
    </main>
  );

  return (
    <main className="checkout-page">
      <div className="checkout-layout">
        <form onSubmit={handleSubmit} className="checkout-form">
          <h1>Checkout</h1>
          <div className="checkout-fields">
            {fields.map(([name, label]) => (
              <label key={name}>{label}
                <input required value={form[name as keyof typeof form]}
                  onChange={e => setForm({ ...form, [name]: e.target.value })} />
              </label>
            ))}
          </div>

          <h2>Payment Method</h2>
          <label className="payment-option">
            <input type="radio" name="payment" checked={payment === "COD"}
              onChange={() => { setPayment("COD"); setError(""); }} />
            Cash on Delivery
          </label>

          <label className="payment-option">
            <input type="radio" name="payment" checked={payment === "UPI"}
              onChange={() => { setPayment("UPI"); setError(""); }} />
            UPI
          </label>
          {payment === "UPI" && (
            <label className="payment-input-label">Enter UPI ID
              <input required placeholder="name@upi" value={upi}
                onChange={e => setUpi(e.target.value)} />
            </label>
          )}

          <label className="payment-option">
            <input type="radio" name="payment" checked={payment === "Card"}
              onChange={() => { setPayment("Card"); setError(""); }} />
            Card
          </label>
          {payment === "Card" && (
            <label className="payment-input-label">Enter Card Number
              <input required inputMode="numeric" autoComplete="off"
                placeholder="Enter card number" value={card} maxLength={19}
                onChange={e => setCard(e.target.value.replace(/\D/g, "").slice(0, 19))} />
            </label>
          )}

          {error && <p role="alert" className="checkout-error">{error}</p>}
          <button type="submit" className="place-order">
            Place Order · ₹{cartTotal.toLocaleString("en-IN")}
          </button>
        </form>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          {cartItems.map(({ product, quantity }) => (
            <div key={product.id} className="summary-item">
              <span>{product.name} × {quantity}</span>
              <span>₹{product.price * quantity}</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Checkout;
