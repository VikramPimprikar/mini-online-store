import { Link } from "react-router-dom";

function GymEquipment() {
  return (
    <Link
      to="/products?category=Gym%20Equipment"
      className="block rounded-2xl border p-6 hover:border-lime-400 hover:shadow-lg"
    >
      <span className="text-3xl">🏋️</span>
      <h3 className="mt-5 text-lg font-bold">Gym Equipment</h3>
      <p className="mt-2 text-sm text-slate-500">
        Build your strength
      </p>
      <p className="mt-5 font-bold">Explore category →</p>
    </Link>
  );
}

export default GymEquipment;