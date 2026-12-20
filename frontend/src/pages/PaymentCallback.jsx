import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function PaymentCallback() {
  const [params] = useSearchParams();
  const nav = useNavigate();
  const [status, setStatus] = useState("Verifying payment...");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const orderId = params.get("orderId");
    if (!orderId) { setStatus("Order ID missing"); return; }

    axios.post(
      `${import.meta.env.VITE_API_URL}/payment/verify`,
      { orderId },
      { headers: { Authorization: `Bearer ${token}` } }
    ).then((r) => {
      if (r.data.verified) nav(`/receipt/${orderId}`, { replace: true });
      else setStatus("Payment failed ya pending. Order history check karo.");
    }).catch(() => setStatus("Verification failed."));
  }, [params, nav, token]);

  return <div className="max-w-md mx-auto p-8 text-center"><p>{status}</p></div>;
}