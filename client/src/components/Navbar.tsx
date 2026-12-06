import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  const isLoggedIn = Boolean(token && user);

  function handleSignOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  }

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-white px-6 py-4 shadow">
      <Link to="/" className="text-2xl font-bold">
        NOVAFIT
      </Link>

      <div className="flex flex-wrap items-center gap-4">
        <Link to="/">Home</Link>
        <Link to="/products">Shop</Link>
        <Link to="/wishlist">Wishlist ♡</Link>
        <Link to="/cart">Cart ({cartCount})</Link>

        {isLoggedIn ? (
          <>
            <Link to="/profile">Profile</Link>
            <Link to="/my-orders">My Orders</Link>
            <button
              onClick={handleSignOut}
              className="rounded bg-black px-4 py-2 text-white"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/signin">Sign In</Link>
            <Link
              to="/signup"
              className="rounded bg-black px-4 py-2 text-white"
            >
              Join Us
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
