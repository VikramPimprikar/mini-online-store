
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const isLoggedIn = Boolean(token && user);

  function handleSignOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-lime-400 px-4 py-2 text-center text-xs font-semibold tracking-wide text-slate-950 sm:text-sm">
        GEAR UP. MOVE BETTER. LIVE STRONGER.
      </div>

      <nav className="border-b border-slate-200 bg-white px-4 sm:px-6">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl"
          >
            NOVA<span className="text-lime-500">FIT</span>
            <span className="ml-2 hidden text-[10px] font-semibold tracking-[0.2em] text-slate-500 sm:inline">
              SPORTS & FITNESS
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm font-medium sm:gap-6">
            <Link
              to="/"
              className="hidden text-slate-600 transition hover:text-lime-600 sm:inline"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="rounded-full bg-slate-100 px-4 py-2.5 font-semibold text-slate-900 transition hover:bg-lime-100"
            >
              Shop
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  className="hidden text-slate-600 transition hover:text-lime-600 sm:inline"
                >
                  Profile
                </Link>

                <Link
                  to="/my-orders"
                  className="hidden text-slate-600 transition hover:text-lime-600 sm:inline"
                >
                  My Orders
                </Link>

                <Link
                  to="/cart"
                  className="font-semibold text-slate-700 transition hover:text-lime-600"
                >
                  Cart
                </Link>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="rounded-full bg-slate-950 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signin"
                  className="hidden text-slate-700 transition hover:text-lime-600 sm:inline"
                >
                  Sign In
                </Link>

                <Link
                  to="/signup"
                  className="rounded-full bg-slate-950 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800"
                >
                  Join Us
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
