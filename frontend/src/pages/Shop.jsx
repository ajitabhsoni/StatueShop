import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (sort) params.append("sort", sort);
      if (category) params.append("category", category);
      axios.get(`${import.meta.env.VITE_API_URL}/products?${params}`)
        .then((r) => setProducts(r.data));
    }, 300);
    return () => clearTimeout(t);
  }, [search, sort, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <Link to="/" className="hover:text-amber-500">Home</Link>
        <span>/</span>
        <span className="text-gray-300">Shop</span>
      </div>
      <h1 className="text-3xl font-serif mb-6">All Statues</h1>
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <input placeholder="Search statues..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded flex-1" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          <option value="">All Categories</option>
          <option value="Shiva Statues">Shiva Statues</option>
          <option value="Glow Idols">Glow Idols</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border p-2 rounded">
          <option value="">Sort: Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {products.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}      </div>
    </div>
  );
}