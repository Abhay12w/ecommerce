import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-10 py-6 bg-black/60 backdrop-blur-md z-50">
      {/* Logo */}
      <div className="text-[#c5a572] font-serif text-2xl tracking-[3px] font-semibold">
        RALPH LAUREN
      </div>

      {/* Nav Links */}
      <ul className="flex space-x-10 text-white font-medium">
        <li>
          <Link
            to="/"
            className="hover:text-[#c5a572] transition duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/shop"
            className="hover:text-[#c5a572] transition duration-300"
          >
            Shop
          </Link>
        </li>
        <li>
          <Link
            to="/about"
            className="hover:text-[#c5a572] transition duration-300"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/contact"
            className="hover:text-[#c5a572] transition duration-300"
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Cart Icon */}
      <Link to="/cart">
        <FiShoppingBag className="text-[#c5a572] text-2xl cursor-pointer hover:scale-110 transition-transform duration-300" />
      </Link>

      <Link
          to="/login"
          className="border border-[#c5a572] text-[#c5a572] px-4 py-2 rounded-md hover:bg-[#c5a572] hover:text-black transition duration-300 font-medium"
        >
          Login
        </Link>
    </nav>
  );
};

export default Navbar;
