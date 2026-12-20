import { useState } from "react";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [tab, setTab] = useState("products");
  const { logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={() => { logout(); nav("/"); }} className="text-red-600 font-semibold">Logout</button>
      </div>
      <div className="flex gap-2 mb-4">
        <button onClick={() => setTab("products")}
          className={`px-4 py-2 rounded ${tab === "products" ? "bg-amber-500" : "bg-gray-200"}`}>Products</button>
        <button onClick={() => setTab("orders")}
          className={`px-4 py-2 rounded ${tab === "orders" ? "bg-amber-500" : "bg-gray-200"}`}>Orders</button>
      </div>
      {tab === "products" ? <AdminProducts /> : <AdminOrders />}
    </div>
  );
}