import { Link } from "react-router-dom";
import { useWishlist } from "../WishlistContext";

function Wishlist() {
  const { wishlist, toggleWishlist } = useWishlist();

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-6 text-3xl font-bold">My Wishlist ♡</h1>

      {wishlist.length === 0 ? (
        <div className="text-center">
          <p className="mb-4 text-gray-600">
            Your wishlist is empty.
          </p>
          <Link
            to="/products"
            className="rounded bg-black px-5 py-3 text-white"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlist.map((product) => (
            <div key={product.id} className="rounded-lg border p-4">
              <img
                src={product.image}
                alt={product.name}
                className="mb-3 h-48 w-full rounded object-cover"
              />

              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="my-2 font-bold">₹{product.price}</p>

              <div className="flex gap-3">
                <Link
                  to={`/products/${product.id}`}
                  className="rounded bg-black px-3 py-2 text-white"
                >
                  View Product
                </Link>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="rounded border px-3 py-2"
                >
                  Remove ♥
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
