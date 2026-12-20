import { useEffect, useState } from "react";
import axios from "axios";
import { getImageUrl } from "../utils/imageUrl";

const STATUSES = ["Placed", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [updating, setUpdating] = useState(null);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const load = () =>
    axios.get(`${import.meta.env.VITE_API_URL}/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => setOrders(r.data))
      .catch((e) => setError(e.response?.data?.message || "Orders load nahi hue"));

  useEffect(() => { load(); }, []);

  const update = async (id, status) => {
    setUpdating(id);
    setError("");
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/orders/${id}/status`,
        { orderStatus: status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Status update failed");
      alert(err.response?.data?.message || "Status update failed");
    } finally {
      setUpdating(null);
    }
  };

  const updatePayment = async (id, paymentStatus) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/orders/${id}/payment`,
        { paymentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await load();
    } catch (err) {
      alert(err.response?.data?.message || "Payment status update failed");
    }
  };

  return (
    <div className="space-y-3">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {orders.length === 0 && <p>Koi order nahi.</p>}
      {orders.map((o) => (
        <div key={o._id} className="border border-gray-700 bg-gray-900 rounded-xl p-4 text-white">
          <div className="flex justify-between mb-1">
            <p className="font-semibold">#{o.orderNumber}</p>
            <span className={`text-xs px-2 py-1 rounded ${o.paymentStatus === "Paid" ? "bg-green-600/20 text-green-400" : "bg-yellow-600/20 text-yellow-400"}`}>
              {o.paymentStatus}
            </span>
          </div>

          <p className="text-xs text-gray-400">
            Placed: {new Date(o.createdAt).toLocaleString("en-IN")}
          </p>
          {o.updatedAt && o.updatedAt !== o.createdAt && (
            <p className="text-xs text-gray-400">
              Last updated: {new Date(o.updatedAt).toLocaleString("en-IN")}
            </p>
          )}

          <p className="text-sm mt-1">Customer: {o.user?.name} ({o.user?.email}, {o.user?.phone})</p>
          <p className="text-sm">
            Address: {o.shippingAddress?.fullName}, {o.shippingAddress?.phone}, {o.shippingAddress?.addressLine}, {o.shippingAddress?.city}, {o.shippingAddress?.state} - {o.shippingAddress?.pincode}
          </p>
          <p className="text-sm font-semibold mt-1">Total: ₹{o.totalAmount} ({o.paymentMode})</p>

          {/* Items with image */}
          <div className="mt-3 space-y-2">
            {o.items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 bg-gray-800 p-2 rounded-lg">
  <img src={getImageUrl(it.image)} alt={it.name} className="w-14 h-14 rounded object-cover border border-gray-700" />
  <div className="flex-1 text-sm">
    <p className="font-semibold">{it.name}</p>
    {it.color && <p className="text-xs text-amber-400">Color: {it.color}</p>}
    <p className="text-gray-400 text-xs">
      Qty: {it.quantity} × ₹{it.price} = <span className="text-amber-400 font-semibold">₹{it.price * it.quantity}</span>
    </p>
  </div>
</div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">Status:</span>
              <select
                value={o.orderStatus}
                onChange={(e) => update(o._id, e.target.value)}
                disabled={updating === o._id}
                className="border border-gray-600 bg-gray-800 p-1 rounded text-sm"
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              {updating === o._id && <span className="text-xs text-gray-400">Saving...</span>}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm">Payment:</span>
              <select
                value={o.paymentStatus}
                onChange={(e) => updatePayment(o._id, e.target.value)}
                className="border border-gray-600 bg-gray-800 p-1 rounded text-sm"
              >
                {["Pending", "Paid", "Failed"].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>

          {o.statusHistory?.length > 0 && (
            <div className="mt-3 border-t border-gray-700 pt-2">
              <p className="text-xs font-semibold text-gray-400 mb-1">Status Timeline</p>
              {o.statusHistory.map((h, i) => (
                <p key={i} className="text-xs text-gray-400">
                  • {h.status} — {new Date(h.changedAt).toLocaleString("en-IN")}
                </p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}