
import { Link, Navigate } from "react-router-dom";

type Order = {
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  items: {
    product: {
      id: number;
      name: string;
      price: number;
    };
    quantity: number;
  }[];
  total: number;
  placedAt: string;
};

function OrderConfirmation() {
  const savedOrder = localStorage.getItem("nova-fit-last-order");

  if (!savedOrder) {
    return <Navigate to="/products" replace />;
  }

  let order: Order;

  try {
    order = JSON.parse(savedOrder);
  } catch {
    return <Navigate to="/products" replace />;
  }

  return (
    <main className="min-h-[60vh] bg-slate-50 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lime-100 text-3xl text-green-700">
            ✓
          </div>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Order Confirmed!</h1>
          <p className="mt-2 text-slate-600">
            Thank you for shopping with NOVA Fit, {order.customer.name}.
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Order number: <span className="font-semibold">{order.orderNumber}</span>
          </p>
        </div>

        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-bold">Items Ordered</h2>
          <div className="mt-4 space-y-4">
            {order.items.map((item) => (
              <div key={item.product.id} className="flex justify-between gap-4">
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-semibold">
                  ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-between border-t pt-4 text-lg font-bold">
            <span>Total</span>
            <span>₹{order.total.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-slate-50 p-5">
          <h2 className="font-bold">Delivery Details</h2>
          <p className="mt-3">{order.customer.name}</p>
          <p className="text-slate-600">{order.customer.email}</p>
          <p className="text-slate-600">{order.customer.phone}</p>
          <p className="mt-2 text-slate-600">
            {order.customer.address}, {order.customer.city},{" "}
            {order.customer.state} - {order.customer.postalCode}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Order placed: {order.placedAt}
          </p>
        </div>

        <Link
          to="/products"
          className="mt-8 block rounded-lg bg-lime-400 px-5 py-3 text-center font-semibold text-slate-950 hover:bg-lime-300"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default OrderConfirmation;
