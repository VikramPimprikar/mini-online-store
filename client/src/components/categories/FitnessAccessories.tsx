import { Link } from "react-router-dom";

function FitnessAccessories() {
  return (
    <Link to="/products?category=Fitness%20Accessories" className="block border bg-white">
      <img
        src="https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500&q=80"
        alt="Fitness accessories and resistance equipment"
        className="h-40 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">Fitness Accessories</h3>
        <p className="text-gray-500">Upgrade your workouts</p>
        <p className="mt-3 font-bold">Explore category →</p>
      </div>
    </Link>
  );
}

export default FitnessAccessories;
