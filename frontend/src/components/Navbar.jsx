import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    nav("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-amber-500/20 text-white px-4 py-3 shadow-lg">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-2 font-serif text-xl text-amber-400 hover:text-amber-300 transition">
          <span className="text-2xl">🕉</span>
          <span>Shiv Statues</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link to="/" className="hover:text-amber-400 transition">Home</Link>
          <Link to="/shop" className="hover:text-amber-400 transition">Shop</Link>
          <Link to="/contact" className="hover:text-amber-400 transition">Contact Us</Link>
          <Link to="/cart" className="relative hover:text-amber-400 transition">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-4 bg-amber-500 text-black text-xs px-1.5 rounded-full font-bold">{count}</span>
            )}
          </Link>
          {user ? (
            <>
              <Link to={user.role === "admin" ? "/admin" : "/profile"} className="hover:text-amber-400 transition">
                {user.role === "admin" ? "Admin" : "Profile"}
              </Link>
              <button onClick={handleLogout} className="text-red-400 hover:text-red-300 transition">Logout</button>
            </>
          ) : (
            <Link to="/login" className="hover:text-amber-400 transition">Login</Link>
          )}
        </div>

        {/* Mobile Button */}
        <div className="flex items-center gap-4 md:hidden">
          <Link to="/cart" className="relative">
            Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-4 bg-amber-500 text-black text-xs px-1.5 rounded-full font-bold">{count}</span>
            )}
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl focus:outline-none">
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 bg-gray-900 rounded-lg p-4 flex flex-col gap-3 text-sm border border-gray-700">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)}>Shop</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>
          {user ? (
            <>
              <Link to={user.role === "admin" ? "/admin" : "/profile"} onClick={() => setIsOpen(false)}>
                {user.role === "admin" ? "Admin Dashboard" : "My Profile"}
              </Link>
              <button onClick={handleLogout} className="text-left text-red-400">Logout</button>
            </>
          ) : (
            <Link to="/login" onClick={() => setIsOpen(false)}>Login / Register</Link>
          )}
        </div>
      )}
    </nav>
  );
}