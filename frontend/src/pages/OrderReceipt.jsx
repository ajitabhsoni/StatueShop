import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function OrderReceipt() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/orders/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((r) => setOrder(r.data));
  }, [id, token]);

  if (!order) return <p className="p-8 text-center">Loading...</p>;

  const print = () => window.print();

  return (
    <div className="max-w-2xl mx-auto p-6 print:p-0">
      <div className="border rounded-xl p-6 bg-white shadow-sm">
        <div className="text-center mb-4">
          <h1 className="text-2xl font-serif text-amber-600">🕉 Shiv Statues</h1>
          <p className="text-xs text-gray-500">Invoice / Receipt</p>
        </div>

        {/* Order Header */}
        <div className="flex justify-between text-sm mb-3">
          <p><strong>Order:</strong> {order.orderNumber}</p>
          <p>{new Date(order.createdAt).toLocaleString("en-IN")}</p>
        </div>

        {/* Shipping Address */}
        <div className="text-sm mb-4">
          <p className="font-semibold">Shipping To:</p>
          <p>{order.shippingAddress?.fullName}, {order.shippingAddress?.phone}</p>
          <p>
            {order.shippingAddress?.addressLine}, {order.shippingAddress?.city},{" "}
            {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
          </p>
        </div>

        {/* Items Table */}
        <table className="w-full text-sm border-t">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Item</th>
              <th className="text-center">Qty</th>
              <th className="text-right">Price</th>
              <th className="text-center">Color</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, i) => (
              <tr key={i} className="border-b">
                <td className="py-2">{item.name}</td>
                <td className="text-center">{item.quantity}</td>
                <td className="text-right">₹{item.price * item.quantity}</td>
                <td className="text-center text-xs font-semibold text-amber-700">
                  {item.color || "-"}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="3" className="text-right py-2 font-bold">Total:</td>
              <td className="text-right font-bold">₹{order.totalAmount}</td>
            </tr>
          </tfoot>
        </table>

        <p className="text-sm mt-3"><strong>Payment:</strong> {order.paymentMode} ({order.paymentStatus})</p>
        <p className="text-sm"><strong>Status:</strong> {order.orderStatus}</p>

        {/* Order Timeline - Sahi jagah aur clean look */}
        {order.statusHistory?.length > 0 && (
          <div className="mt-4 border-t pt-3">
            <p className="text-sm font-semibold mb-1">Order Timeline</p>
            {order.statusHistory.map((h, i) => (
              <p key={i} className="text-xs text-gray-600">
                • {h.status} — {new Date(h.changedAt).toLocaleString("en-IN")}
              </p>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={print}
        className="mt-4 w-full bg-amber-500 py-2 rounded font-semibold print:hidden hover:bg-amber-400 transition"
      >
        Print / Save as PDF
      </button>
    </div>
  );
}