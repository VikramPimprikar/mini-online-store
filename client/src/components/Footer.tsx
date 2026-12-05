
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-white sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div>
          <Link to="/" className="text-xl font-bold tracking-tight">
            NOVA <span className="text-lime-400">FIT</span>
          </Link>

          <p className="text-slate-300 mt-3">
            Sports &amp; Fitness Store
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Gear up. Move better. Go further.
          </p>
        </div>

        <div>
          <h2 className="font-bold mb-3">Explore</h2>

          <div className="flex flex-col gap-2 text-slate-300">
            <Link to="/about" className="hover:text-lime-400">
              About Us
            </Link>
            <Link to="/products" className="hover:text-lime-400">
              Shop
            </Link>
            <Link to="/contact" className="hover:text-lime-400">
              Contact Us
            </Link>
          </div>
        </div>

        <div>
          <h2 className="font-bold mb-3">Customer Support</h2>
          <p className="text-slate-300 leading-6">
            Have a question? Visit our Contact Us page.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-slate-700 pt-5">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} NOVA Fit. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
