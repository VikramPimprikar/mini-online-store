import { Link } from "react-router-dom";

function FitnessAccessories() {
  return (
    <Link
      to="/products?category=Fitness%20Accessories"
      className="block rounded-2xl border p-6 hover:border-lime-400 hover:shadow-lg"
    >
      <span className="text-3xl">💪</span>
      <h3 className="mt-5 text-lg font-bold">Fitness Accessories</h3>
      <p className="mt-2 text-sm text-slate-500">
        Upgrade your workouts
      </p>
      <p className="mt-5 font-bold">Explore category →</p>
    </Link>
  );
}

export default FitnessAccessories;