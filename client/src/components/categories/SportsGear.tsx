
import { Link } from "react-router-dom";

function SportsGear() {
  return (
    <Link to="/products?category=Sports%20Gear" className="block border bg-white">
      <img
        src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80"
        alt="Sports and athletic training"
        className="h-40 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold">Sports Gear</h3>
        <p className="text-gray-500">Play with confidence</p>
        <p className="mt-3 font-bold">Explore category →</p>
      </div>
    </Link>
  );
}

export default SportsGear;
