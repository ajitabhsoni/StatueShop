import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import HeroVideo from "../components/HeroVideo";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/products`)
      .then((r) => setProducts(r.data.slice(0, 8)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-black text-white">
      <HeroVideo />

      <section className="max-w-6xl mx-auto px-4 py-16 relative perspective-1500">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <h2 className="text-3xl md:text-4xl font-serif text-center mb-2 relative animate-fade-up">
          Featured Idols
        </h2>
        <p className="text-center text-gray-400 mb-10 relative animate-fade-up">
          Handpicked divine statues with radium glow
        </p>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {products.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-black font-bold px-10 py-3 rounded-full transition-all hover:shadow-[0_0_40px_rgba(245,158,11,0.7)] hover:-translate-y-1 hover:scale-105"
          >
            View All Statues →
          </Link>
        </div>
      </section>

      {/* 3D Feature cards */}
      <section className="max-w-6xl mx-auto px-4 pb-20 grid md:grid-cols-3 gap-6 perspective-1500">
        {[
          { icon: "✨", title: "Radium Glow", desc: "Raat me chamakta hai — divine aura" },
          { icon: "🖐️", title: "Handcrafted", desc: "Har idol artisan ke haath se bana" },
          { icon: "🚚", title: "Safe Delivery", desc: "Solid packaging, pan-India shipping" },
        ].map((f, i) => (
          <div
            key={i}
            className="card-3d animate-card-enter bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-8 text-center hover:border-amber-500/40"
            style={{ animationDelay: `${i * 0.15}s`, transformStyle: "preserve-3d" }}
          >
            <p className="text-5xl mb-4" style={{ transform: "translateZ(40px)" }}>{f.icon}</p>
            <h3 className="font-bold text-amber-400 mb-2 text-lg" style={{ transform: "translateZ(30px)" }}>{f.title}</h3>
            <p className="text-sm text-gray-400" style={{ transform: "translateZ(20px)" }}>{f.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}