
import { Link } from "react-router-dom";

function GymEquipment() {
  return (
    <Link to="/products?category=Gym%20Equipment" className="block border bg-white">
      <img
        src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&q=80"
        alt="Gym equipment and weights"
        className="h-40 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">Gym Equipment</h3>
        <p className="text-gray-500">Build your strength</p>
        <p className="mt-3 font-bold">Explore category →</p>
      </div>
    </Link>
  );
}

export default GymEquipment;
