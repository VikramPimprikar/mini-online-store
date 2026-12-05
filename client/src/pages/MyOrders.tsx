
import { Link } from "react-router-dom";

function MyOrders() {
  const orders = JSON.parse(
    localStorage.getItem("nova-fit-orders") || "[]"
  );

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">My Orders</h1>

        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center">
            <p>You haven't placed any orders yet.</p>
            <Link to="/products" className="mt-4 inline-block font-semibold text-lime-700">
              Start Shopping
            </Link>
          </div>
        ) : (
          orders.slice().reverse().map((order: any) => (
            <div key={order.orderNumber} className="mb-4 rounded-xl border bg-white p-5">
              <p className="font-bold">{order.orderNumber}</p>
              <p className="mt-1 text-sm text-slate-500">{order.placedAt}</p>

              {order.items.map((item: any) => (
                <p key={item.product.id} className="mt-2">
                  {item.product.name} × {item.quantity}
                </p>
              ))}

              <p className="mt-3 font-bold">
                Total: ₹{order.total.toLocaleString("en-IN")}
              </p>
              <p className="mt-1 text-sm text-green-700">Order placed</p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}

export default MyOrders;
