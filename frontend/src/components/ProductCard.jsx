import { useRef } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getImageUrl } from "../utils/imageUrl";

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  const cardRef = useRef(null);

  const reviews = product.reviews || [];
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  // Color automatically pick karo: pehla color, agar nahi hai to "Default" ya khali
  const defaultColor = product.colors?.[0] || product.color || "";

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px) scale(1.03)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateZ(0) scale(1)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-3d animate-card-enter bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 group"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <Link to={`/product/${product._id}`}>
        <div className="aspect-square overflow-hidden relative">
          <img
            src={getImageUrl(product.images?.[0])}
            alt={product.name}
            className="img-3d w-full h-full object-cover"
          />
          {product.originalPrice && (
            <span className="absolute top-2 left-2 bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded shadow-lg">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          )}
          {/* Card pe color dikhana ho to ye badge use kar sakte ho */}
          {defaultColor && (
            <span className="absolute bottom-2 left-2 bg-black/70 text-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-amber-500/40">
              {defaultColor}
            </span>
          )}
        </div>
      </Link>
      <div className="p-4" style={{ transform: "translateZ(30px)" }}>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold text-white truncate">{product.name}</h3>
        </Link>
        {avg && <p className="text-xs text-amber-400 mt-1">★ {avg} ({reviews.length})</p>}
        <div className="flex items-center gap-2 mt-1">
          <p className="text-amber-500 font-bold text-lg">₹{product.price}</p>
          {product.originalPrice && (
            <span className="text-gray-500 line-through text-sm">₹{product.originalPrice}</span>
          )}
        </div>
        <button
          // YAHAN CHANGE: defaultColor pass kar rahe hain
          onClick={() => addToCart(product, defaultColor)}
          className="w-full mt-4 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold py-2 rounded-lg transition-all hover:shadow-[0_0_25px_rgba(245,158,11,0.6)]"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}