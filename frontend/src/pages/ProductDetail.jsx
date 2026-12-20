import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

// Backend uploads aur public images dono handle karne ke liye
const getImageUrl = (img) => {
  if (!img) return "";
  if (img.startsWith("http") || img.startsWith("/images")) return img;
  return `${import.meta.env.VITE_API_URL.replace("/api", "")}${img}`;
};

export default function ProductDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const token = localStorage.getItem("token");

  const [product, setProduct] = useState(null);
  const [selected, setSelected] = useState(0);
  const [selectedColor, setSelectedColor] = useState(""); // naya
  const [canReview, setCanReview] = useState(false);
  const [reviewForm, setReviewForm] = useState({ name: "", title: "", rating: 5, comment: "", images: "" });
  const [submitting, setSubmitting] = useState(false);

  const imgRef = useRef(null);

  const handleImgMove = (e) => {
    const el = imgRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 10;
    el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`;
  };

  const handleImgLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
    }
  };

  const load = () => {
    axios.get(`${import.meta.env.VITE_API_URL}/products/${id}`).then((r) => {
      setProduct(r.data);
      if (r.data.colors?.length > 0) setSelectedColor(r.data.colors[0]); // pehla color default
      else setSelectedColor("");
    });
  };

  useEffect(() => { load(); }, [id]);

  useEffect(() => {
    if (!token) { setCanReview(false); return; }
    axios.get(`${import.meta.env.VITE_API_URL}/products/${id}/can-review`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => setCanReview(r.data.canReview)).catch(() => setCanReview(false));
  }, [id, token]);

  if (!product) return <p className="p-8 text-center text-white">Loading...</p>;

  const reviews = product.reviews || [];
  const avg = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  const handleAdd = () => {
      const colorToSend = selectedColor || product.colors?.[0] || "";

    addToCart(product, colorToSend);
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.comment) return alert("Name aur comment bharo");
    setSubmitting(true);
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/products/${id}/reviews`,
        {
          ...reviewForm,
          rating: Number(reviewForm.rating),
          images: reviewForm.images
            ? reviewForm.images.split(",").map((s) => s.trim()).filter(Boolean)
            : [],
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviewForm({ name: "", title: "", rating: 5, comment: "", images: "" });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Review add nahi hua");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-white animate-fade-up">
      <div className="grid md:grid-cols-2 gap-10">
        {/* 3D Gallery */}
        <div className="perspective-1000">
          <div
            ref={imgRef}
            onMouseMove={handleImgMove}
            onMouseLeave={handleImgLeave}
            className="aspect-square rounded-2xl overflow-hidden bg-gray-900 mb-4 shadow-[0_25px_70px_-15px_rgba(245,158,11,0.45)] transition-transform duration-300"
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={getImageUrl(product.images?.[selected])}
              className="w-full h-full object-cover"
              alt={product.name}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {product.images?.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  i === selected
                    ? "border-amber-500 scale-105 shadow-[0_0_15px_rgba(245,158,11,0.6)]"
                    : "border-gray-700 hover:border-amber-300"
                }`}
              >
                <img src={getImageUrl(img)} className="w-full h-full object-cover" alt={`thumb-${i}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-serif mb-2">{product.name}</h1>

          {avg && (
            <div className="flex items-center gap-2 mb-3">
              <span className="text-amber-400 text-lg">★ {avg}</span>
              <span className="text-gray-400 text-sm">({reviews.length} reviews)</span>
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <p className="text-3xl font-bold text-amber-500">₹{product.price}</p>
            {product.originalPrice && (
              <p className="text-gray-400 line-through text-lg">₹{product.originalPrice}</p>
            )}
          </div>

          <p className="text-gray-300 mb-6 leading-relaxed whitespace-pre-line">
            {product.description}
          </p>

          {/* Selectable Colors */}
          {product.colors?.length > 0 && (
            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-2">
                Select Color: <span className="text-amber-400 font-semibold">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedColor(c)}
                    className={`px-3 py-1 text-xs border rounded-full transition-all ${
                      selectedColor === c
                        ? "border-amber-500 text-black bg-amber-500 font-semibold scale-105"
                        : "border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="text-sm text-green-400 mb-6 font-semibold">In Stock: {product.stock}</p>

          <button
            onClick={handleAdd}
            className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl mb-3 transition-all hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:-translate-y-0.5"
          >
            Add to Cart
          </button>
          <button
            onClick={() => { handleAdd(); nav("/checkout"); }}
            className="w-full border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-black font-bold py-3 rounded-xl transition-all"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-14 border-t border-gray-800 pt-8">
        <h2 className="text-2xl font-serif mb-6">Customer Reviews</h2>

        {reviews.length === 0 && (
          <p className="text-gray-400 mb-6">Abhi koi review nahi.</p>
        )}

        <div className="space-y-4 mb-8">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="border border-gray-800 rounded-xl p-4 bg-gray-900/50 hover:border-amber-500/30 transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold flex items-center gap-2">
                    {r.name}
                    {r.verified && (
                      <span className="text-[10px] bg-green-600/20 text-green-400 px-2 py-0.5 rounded-full border border-green-600/40">
                        ✓ Verified
                      </span>
                    )}
                  </p>
                  {r.title && <p className="text-sm text-amber-400">{r.title}</p>}
                </div>
                <p className="text-amber-400">
                  {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                </p>
              </div>
              <p className="text-gray-300 mt-2 text-sm">{r.comment}</p>
              {r.images?.length > 0 && (
                <div className="flex gap-2 mt-2">
                  {r.images.map((img, j) => (
                    <img
                      key={j}
                      src={getImageUrl(img)}
                      className="w-16 h-16 rounded object-cover"
                      alt=""
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {canReview ? (
          <form
            onSubmit={submitReview}
            className="bg-gray-900 p-5 rounded-xl border border-amber-500/30 space-y-3"
          >
            <h3 className="text-lg font-bold text-amber-500">
              {user?.role === "admin" ? "Add Review (Admin)" : "Write a Review"}
            </h3>
            <input
              placeholder="Your Name"
              value={reviewForm.name}
              onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 p-3 rounded"
              required
            />
            <input
              placeholder="Review Title (optional)"
              value={reviewForm.title}
              onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 p-3 rounded"
            />
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 p-3 rounded"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} Star{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <textarea
              placeholder="Your review..."
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 p-3 rounded"
              rows={3}
              required
            />
            <input
              placeholder="Image URLs (comma separated, optional)"
              value={reviewForm.images}
              onChange={(e) => setReviewForm({ ...reviewForm, images: e.target.value })}
              className="w-full bg-gray-800 border border-gray-600 p-3 rounded"
            />
            <button
              disabled={submitting}
              className="bg-amber-500 text-black font-bold px-6 py-2 rounded disabled:opacity-50 hover:bg-amber-400 transition"
            >
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <p className="text-sm text-gray-500 bg-gray-900/50 border border-gray-800 rounded-xl p-4">
            {user
              ? "Review sirf delivered order ke baad hi de sakte ho."
              : "Review dene ke liye login karo aur product deliver hone ka wait karo."}
          </p>
        )}
      </div>
    </div>
  );
}