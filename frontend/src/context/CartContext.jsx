import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart")) || []);

  useEffect(() => { localStorage.setItem("cart", JSON.stringify(cart)); }, [cart]);

  const addToCart = (product, color = "") => {
    setCart((prev) => {
      const exist = prev.find((p) => p._id === product._id && (p.color || "") === color);
      if (exist) {
        return prev.map((p) =>
          p._id === product._id && (p.color || "") === color
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...product, color, quantity: 1 }];
    });
  };

  const removeFromCart = (id, color = "") =>
    setCart((prev) => prev.filter((p) => !(p._id === id && (p.color || "") === color)));

  const updateQty = (id, q, color = "") => {
    if (q < 1) return removeFromCart(id, color);
    setCart((prev) =>
      prev.map((p) =>
        p._id === id && (p.color || "") === color ? { ...p, quantity: q } : p
      )
    );
  };

  const clearCart = () => setCart([]);
  const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const count = cart.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);