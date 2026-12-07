
import { Link } from "react-router-dom";

function YogaRecovery() {
  return (
    <Link to="/products?category=Yoga%20%26%20Recovery" className="block border bg-white">
      <img
        src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&q=80"
        alt="Yoga practice and wellness"
        className="h-40 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">Yoga & Recovery</h3>
        <p className="text-gray-500">Restore and recharge</p>
        <p className="mt-3 font-bold">Explore category →</p>
      </div>
    </Link>
  );
}

export default YogaRecovery;
