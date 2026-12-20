import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getImageUrl } from "../utils/imageUrl";

export default function Cart() {
  const { cart, removeFromCart, updateQty, total } = useCart();
  const nav = useNavigate();

  if (cart.length === 0) return (
    <div className="max-w-2xl mx-auto p-8 text-center">
      <p className="text-xl mb-4">Cart khali hai</p>
      <Link to="/shop" className="bg-amber-500 px-6 py-2 rounded">Shop Now</Link>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <div className="space-y-3">
        {cart.map((item) => (
  <div key={`${item._id}-${item.color || "default"}`} className="flex items-center gap-3 border p-3 rounded-xl">
    <img src={getImageUrl(item.images?.[0])} className="w-20 h-20 rounded object-cover" alt={item.name} />
    <div className="flex-1">
      <p className="font-semibold">{item.name}</p>
      {item.color && <p className="text-xs text-amber-600">Color: {item.color}</p>}
      <p className="text-amber-600">₹{item.price}</p>
      <div className="flex items-center gap-2 mt-1">
        <button onClick={() => updateQty(item._id, item.quantity - 1, item.color)} className="border px-2 rounded">−</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQty(item._id, item.quantity + 1, item.color)} className="border px-2 rounded">+</button>
      </div>
    </div>
    <button onClick={() => removeFromCart(item._id, item.color)} className="text-red-500 text-sm">Remove</button>
  </div>
))}
      </div>
      <div className="mt-6 flex justify-between items-center bg-gray-50 p-4 rounded-xl">
        <p className="text-lg font-bold">Total: ₹{total}</p>
        <button onClick={() => nav("/checkout")}
          className="bg-amber-500 px-6 py-2 rounded font-semibold">Checkout</button>
      </div>
    </div>
  );
}