
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [showProfile, setShowProfile] = useState(false);
  const isLoggedIn = Boolean(
    localStorage.getItem("token") && localStorage.getItem("user")
  );

  function handleSignOut() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setShowProfile(false);
    navigate("/");
  }

  return (
    <header className="text-white">
      <nav className="flex flex-wrap items-center gap-5 bg-gray-950 p-4">
        <Link to="/" className="text-3xl font-bold">
          NOVA<span className="text-lime-400">FIT</span>
        </Link>

        <div className="flex-1">
          <p className="text-sm text-gray-300">Welcome to NOVAFIT</p>
          <p className="font-bold">Fitness gear for every goal</p>
        </div>

        {isLoggedIn ? (
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="font-bold"
            >
              Account & Profile ▾
            </button>

            {showProfile && (
              <div className="absolute right-0 z-50 mt-2 w-40 bg-white py-2 text-black">
                <Link
                  to="/profile"
                  onClick={() => setShowProfile(false)}
                  className="block p-2 hover:bg-gray-100"
                >
                  My Profile
                </Link>
                <Link
                  to="/my-orders"
                  onClick={() => setShowProfile(false)}
                  className="block p-2 hover:bg-gray-100"
                >
                  My Orders
                </Link>
                <button
                  onClick={handleSignOut}
                  className="w-full p-2 text-left hover:bg-gray-100"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <div>
            <p className="text-sm text-gray-300">Welcome</p>
            <Link to="/signin" className="font-bold">
              Sign in / Join NOVAFIT
            </Link>
          </div>
        )}

        <Link to="/cart" className="font-bold">
          Cart <span className="text-lime-400">({cartCount})</span>
        </Link>
      </nav>

      <nav className="flex flex-wrap items-center gap-6 bg-gray-800 px-6 py-3 font-bold">
        <Link to="/" className="hover:text-lime-400">
          Home
        </Link>
        <Link to="/products" className="hover:text-lime-400">
          Shop All
        </Link>
        <Link to="/wishlist" className="hover:text-lime-400">
          Wishlist ♡
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
