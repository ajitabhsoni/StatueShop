import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../utils/imageUrl";

export default function Profile() {
  const [orders, setOrders] = useState([]);
  const { user, logout } = useAuth();
  const token = localStorage.getItem("token");
  const nav = useNavigate();

  useEffect(() => {
    if (!token) return nav("/login");
    axios.get(`${import.meta.env.VITE_API_URL}/orders/my-orders`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => setOrders(r.data));
  }, [token, nav]);

  const statusColor = (s) => {
    if (s === "Delivered") return "bg-green-100 text-green-700";
    if (s === "Cancelled") return "bg-red-100 text-red-700";
    if (s === "Shipped") return "bg-blue-100 text-blue-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Hello, {user?.name}</h1>
        <button onClick={logout} className="text-red-600 font-semibold">Logout</button>
      </div>

      <h2 className="text-xl font-semibold mb-3">Order History</h2>
      {orders.length === 0 && <p className="text-gray-500">Koi order nahi.</p>}

      <div className="space-y-4">
        {orders.map((o) => (
          <Link to={`/receipt/${o._id}`} key={o._id}
            className="block border rounded-xl p-4 hover:shadow transition">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500">#{o.orderNumber}</p>
              <span className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColor(o.orderStatus)}`}>
                {o.orderStatus}
              </span>
            </div>

            {/* Product images row */}
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {o.items.map((it, i) => (
                <div key={i} className="relative flex-shrink-0">
                  <img
                    src={getImageUrl(it.image)}
                    alt={it.name}
                    className="w-16 h-16 rounded-lg object-cover border border-gray-200"
                  />
                  {it.quantity > 1 && (
                    <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-[10px] font-bold px-1.5 rounded-full">
                      ×{it.quantity}
                    </span>
                  )}
                  {it.color && (
    <span className="block text-[10px] text-center text-amber-600 font-semibold mt-0.5">{it.color}</span>
  )}
                </div>
              ))}
            </div>

            <p className="font-semibold mt-2">₹{o.totalAmount} — {o.items.length} item(s)</p>
            <p className="text-sm text-gray-500">
              {o.paymentMode} • Payment: {o.paymentStatus}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Placed: {new Date(o.createdAt).toLocaleString("en-IN")}
            </p>
            {o.orderStatus === "Delivered" && o.updatedAt && (
              <p className="text-xs text-green-600 mt-0.5">
                Delivered: {new Date(o.updatedAt).toLocaleString("en-IN")}
              </p>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}