import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const nav = useNavigate();
  const token = localStorage.getItem("token");
  const ordered = useRef(false);
  const mounted = useRef(false);

  const [address, setAddress] = useState({
    fullName: user?.name || "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [paymentMode, setPaymentMode] = useState("COD");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    if (!token) {
      nav("/login?redirect=/checkout", { replace: true });
      return;
    }
    if (cart.length === 0 && !ordered.current) {
      nav("/cart", { replace: true });
    }
    // eslint-disable-next-line
  }, []);

  const change = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    const items = cart.map((p) => ({
      product: p._id,
      name: p.name,
      price: p.price,
      image: p.images?.[0],
      color: p.color || "",
      quantity: p.quantity,
    }));

    try {
      if (paymentMode === "COD") {
        // COD — pehle jaisa hi
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/orders`,
          {
            items,
            shippingAddress: address,
            paymentMode: "COD",
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        ordered.current = true;
        clearCart();
        nav(`/receipt/${data._id}`, { replace: true });
      } else {
  // ONLINE — Cashfree flow
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/payment/create-order`,
    { items, shippingAddress: address },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  // Cashfree JS SDK load karo
  const { load } = await import("@cashfreepayments/cashfree-js");
  const cashfree = await load({ mode: "sandbox" }); // Live pe "production"

  // Checkout open karo (modal ya redirect)
  const result = await cashfree.checkout({
    paymentSessionId: data.paymentSessionId,
    redirectTarget: "_modal", // popup; "_self" same window
  });

  if (result.error) {
    alert(result.error.message || "Payment failed");
    setLoading(false);
    return;
  }

  // Payment complete — verify karo
  const verify = await axios.post(
    `${import.meta.env.VITE_API_URL}/payment/verify`,
    { orderId: data.orderId },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (verify.data.verified) {
    ordered.current = true;
    clearCart();
    nav(`/receipt/${data.orderId}`, { replace: true });
  } else {
    alert("Payment verify nahi hua. Order history check karo.");
    setLoading(false);
  }
}
    } catch (err) {
      alert(err.response?.data?.message || err.message);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <form onSubmit={placeOrder} className="space-y-3">
        <input
          name="fullName"
          placeholder="Full Name"
          value={address.fullName}
          onChange={change}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="phone"
          placeholder="Mobile Number"
          value={address.phone}
          onChange={change}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="addressLine"
          placeholder="Address (House, Street, Area)"
          value={address.addressLine}
          onChange={change}
          className="w-full border p-2 rounded"
          required
        />
        <div className="grid grid-cols-2 gap-2">
          <input
            name="city"
            placeholder="City"
            value={address.city}
            onChange={change}
            className="border p-2 rounded"
            required
          />
          <input
            name="state"
            placeholder="State"
            value={address.state}
            onChange={change}
            className="border p-2 rounded"
            required
          />
        </div>
        <input
          name="pincode"
          placeholder="Pincode"
          value={address.pincode}
          onChange={change}
          className="w-full border p-2 rounded"
          required
        />

        <div className="border rounded p-3">
          <p className="font-semibold mb-2">Payment Mode</p>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="COD"
              checked={paymentMode === "COD"}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2 mt-1">
            <input
              type="radio"
              value="ONLINE"
              checked={paymentMode === "ONLINE"}
              onChange={(e) => setPaymentMode(e.target.value)}
            />
            Online (UPI / Card) — PhonePe
          </label>
        </div>

        <div className="bg-gray-50 p-3 rounded flex justify-between font-bold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
        <button
          disabled={loading}
          className="w-full bg-amber-500 py-3 rounded font-semibold"
        >
          {loading ? "Redirecting to PhonePe..." : `Place Order (${paymentMode})`}
        </button>
      </form>
    </div>
  );
}