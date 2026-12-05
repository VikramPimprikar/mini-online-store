
import { Link, Navigate } from "react-router-dom";

function Profile() {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  if (!token || !savedUser) {
    return <Navigate to="/signin" replace />;
  }

  let user: { name?: string; email?: string };

  try {
    user = JSON.parse(savedUser);
  } catch {
    return <Navigate to="/signin" replace />;
  }

  return (
    <main className="min-h-[60vh] bg-slate-50 px-5 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-lime-700">Your account</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">My Profile</h1>

        <p className="mt-2 text-slate-600">
          Welcome to your NOVA Fit account.
        </p>

        <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div>
            <p className="text-sm text-slate-500">Full Name</p>
            <p className="font-semibold">{user.name || "Not available"}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email Address</p>
            <p className="font-semibold">{user.email || "Not available"}</p>
          </div>
        </div>

        <Link
          to="/products"
          className="mt-6 inline-block rounded-lg bg-lime-400 px-5 py-3 font-semibold text-slate-950 hover:bg-lime-300"
        >
          Continue Shopping
        </Link>
      </div>
    </main>
  );
}

export default Profile;
