import { useEffect, useState } from "react";
import axios from "axios";
import { getImageUrl } from "../utils/imageUrl"; // <-- add


export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "", price: "", originalPrice: "", description: "",
    images: "", colors: "", stock: 10
  });
  const [editId, setEditId] = useState(null);
  const [uploading, setUploading] = useState(false);
  const token = localStorage.getItem("token");

  const load = () => axios.get(`${import.meta.env.VITE_API_URL}/products`).then((r) => setProducts(r.data));
  useEffect(() => { load(); }, []);

  const handleEditClick = (p) => {
    setForm({
      name: p.name,
      price: p.price,
      originalPrice: p.originalPrice || "",
      description: p.description || "",
      images: (p.images || []).join(", "),
      colors: (p.colors || []).join(", "), // array to string
      stock: p.stock,
    });
    setEditId(p._id);
    window.scrollTo(0, 0);
  };

  // Laptop se images upload karne ka function
  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]);
    }

    setUploading(true);
    try {
      const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/products/upload`,
        formData,
        { headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" } }
      );
      // purane images string me naye uploads add karo
      const newImages = data.urls.join(", ");
      setForm((prev) => ({
        ...prev,
        images: prev.images ? `${prev.images}, ${newImages}` : newImages,
      }));
    } catch (err) {
      alert("Image upload failed: " + (err.response?.data?.message || err.message));
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
      stock: Number(form.stock),
      images: form.images.split(",").map((s) => s.trim()).filter(Boolean),
      colors: form.colors.split(",").map((s) => s.trim()).filter(Boolean),
    };

    try {
      if (editId) {
        await axios.put(`${import.meta.env.VITE_API_URL}/products/${editId}`, payload,
          { headers: { Authorization: `Bearer ${token}` } });
        setEditId(null);
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/products`, payload,
          { headers: { Authorization: `Bearer ${token}` } });
      }
      setForm({ name: "", price: "", originalPrice: "", description: "", images: "", colors: "", stock: 10 });
      load();
    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    }
  };

  const del = async (id) => {
    if (!confirm("Are you sure you want to delete?")) return;
    await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`,
      { headers: { Authorization: `Bearer ${token}` } });
    load();
  };

  return (
    <div className="text-white">
      <form onSubmit={submit} className="space-y-3 bg-gray-900 p-5 rounded-xl mb-8 border border-gray-700">
        <h2 className="text-xl font-bold text-amber-500 mb-2">{editId ? "Edit Statue" : "Add New Statue"}</h2>

        <input placeholder="Statue Title" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-gray-800 border border-gray-600 p-3 rounded" required />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input type="number" placeholder="Selling Price (₹)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="bg-gray-800 border border-gray-600 p-3 rounded" required />
          <input type="number" placeholder="MRP / Original Price (₹)" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
            className="bg-gray-800 border border-gray-600 p-3 rounded" />
          <input type="number" placeholder="Stock Qty" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="bg-gray-800 border border-gray-600 p-3 rounded" />
        </div>

        <textarea placeholder="Description (Material, Height, Glow details)" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full bg-gray-800 border border-gray-600 p-3 rounded" rows={4} />

        {/* Naya: Colors input */}
        <input placeholder="Colors (Comma separated: Blue, Black, Golden)" value={form.colors}
          onChange={(e) => setForm({ ...form, colors: e.target.value })}
          className="w-full bg-gray-800 border border-gray-600 p-3 rounded" />
        <p className="text-xs text-gray-400">Ex: Black, Blue, Silver, Golden</p>

        {/* Naya: File upload option */}
        <div className="bg-gray-800 border border-gray-600 p-3 rounded">
          <label className="block text-sm font-semibold text-amber-400 mb-1">
            Laptop se Images Upload karo (Multiple select kar sakte ho)
          </label>
          <input type="file" multiple accept="image/*" onChange={handleFileUpload}
            className="w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-amber-500 file:text-black hover:file:bg-amber-400" />
          {uploading && <p className="text-xs text-amber-400 mt-1">Uploading...</p>}
        </div>

        {/* Manual URL input (upload hone ke baad yahan paths dikhenge) */}
        <input placeholder="Image URLs (Comma separated)" value={form.images}
          onChange={(e) => setForm({ ...form, images: e.target.value })}
          className="w-full bg-gray-800 border border-gray-600 p-3 rounded" required />
        <p className="text-xs text-gray-400">Aap direct upload kar sakte ho, ya /images/shiva1.jpg jaise path daal sakte ho.</p>

        <div className="flex gap-2">
          <button disabled={uploading} className="bg-amber-500 text-black font-bold px-6 py-2 rounded disabled:opacity-50">
            {editId ? "Update Product" : "Add Product"}
          </button>
          {editId && (
            <button type="button" onClick={() => { setEditId(null); setForm({ name: "", price: "", originalPrice: "", description: "", images: "", colors: "", stock: 10 }); }}
              className="bg-gray-600 px-6 py-2 rounded">Cancel Edit</button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p._id} className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-900 p-4 rounded-xl border border-gray-700 gap-4">
            <div className="flex items-center gap-4">
                <img src={getImageUrl(p.images?.[0])} className="w-16 h-16 rounded object-cover border border-gray-600" alt="" />              <div>
                <p className="font-semibold text-lg">{p.name}</p>
                <p className="text-sm text-gray-400">Price: ₹{p.price} | Stock: {p.stock}</p>
                {p.colors?.length > 0 && (
                  <p className="text-xs text-amber-400">Colors: {p.colors.join(", ")}</p>
                )}
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <button onClick={() => handleEditClick(p)} className="flex-1 md:flex-none text-blue-400 border border-blue-400 px-4 py-2 rounded hover:bg-blue-400 hover:text-black transition">Edit</button>
              <button onClick={() => del(p._id)} className="flex-1 md:flex-none text-red-400 border border-red-400 px-4 py-2 rounded hover:bg-red-400 hover:text-black transition">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}