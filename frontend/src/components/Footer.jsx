import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 mt-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-amber-400 font-serif text-xl mb-2">🕉 Shiv Statues</h3>
          <p className="text-sm">
            Handcrafted Radium Idols — owned and operated by <strong className="text-white">Ajitabh Kamlesh Soni</strong>.
          </p>
          <p className="text-sm mt-2">
            Kandivali East, Mumbai, Maharashtra - 400101, India
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm">
            <li><Link to="/" className="hover:text-amber-400">Home</Link></li>
            <li><Link to="/shop" className="hover:text-amber-400">Shop</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400">Contact Us</Link></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h4 className="text-white font-semibold mb-2">Policies</h4>
          <ul className="space-y-1 text-sm">
            <li><Link to="/privacy-policy" className="hover:text-amber-400">Privacy Policy & Terms</Link></li>
            <li><Link to="/contact" className="hover:text-amber-400">Refund & Shipping Info</Link></li>
          </ul>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-8 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} Shiv Statues (Ajitabh Kamlesh Soni). All rights reserved.
      </div>
    </footer>
  );
}