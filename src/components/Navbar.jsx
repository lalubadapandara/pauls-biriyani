import { Link } from "react-router-dom";
import Logo from "../assets/logo-paulsnav.png";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black bg-opacity-80 text-white p-4 z-10 flex items-center justify-between">
      
      {/* 🔹 Left: Logo only */}
      <img src={Logo} alt="Paul's Logo" className="h-11 w-auto ml-8" />

      {/* 🔸 Center: Navigation links using <Link /> */}
      <div className="flex justify-center space-x-6">
        <Link to="/" className="hover:text-yellow-300">Home</Link>
        <Link to="/menu" className="hover:text-yellow-300">Menu</Link>
        <Link to="/story" className="hover:text-yellow-300">Story</Link>
        <Link to="/gallery" className="hover:text-yellow-300">Gallery</Link>
        <Link to="/contact" className="hover:text-yellow-300">Contact Us</Link>
      </div>

      {/* 🔹 Right: Order Now button */}
      <a
        href="https://www.zomato.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#E74F22] text-white font-semibold px-4 py-2 mr-8 rounded-full hover:bg-yellow-500 transition"
      >
        ORDER NOW
      </a>
    </nav>
  );
}

export default Navbar;
