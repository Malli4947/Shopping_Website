"use client";

import { createContext, useContext, useEffect, useReducer } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "fashionly-cart";

function reducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD": {
      const { product, size, color, qty = 1 } = action.payload;
      const key = `${product.id}__${size}__${color}`;
      const existing = state.find((i) => i.key === key);
      if (existing) {
        return state.map((i) =>
          i.key === key ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...state,
        {
          key,
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: product.price,
          mrp: product.mrp,
          image: product.image,
          size,
          color,
          qty,
        },
      ];
    }
    case "REMOVE":
      return state.filter((i) => i.key !== action.payload);
    case "QTY":
      return state
        .map((i) =>
          i.key === action.payload.key
            ? { ...i, qty: Math.max(1, action.payload.qty) }
            : i
        )
        .filter(Boolean);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);

  // Load once on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) dispatch({ type: "HYDRATE", payload: JSON.parse(saved) });
    } catch (_) {}
  }, []);

  // Persist on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_) {}
  }, [items]);

  const value = {
    items,
    addItem: (payload) => dispatch({ type: "ADD", payload }),
    removeItem: (key) => dispatch({ type: "REMOVE", payload: key }),
    setQty: (key, qty) => dispatch({ type: "QTY", payload: { key, qty } }),
    clear: () => dispatch({ type: "CLEAR" }),
    count: items.reduce((n, i) => n + i.qty, 0),
    subtotal: items.reduce((n, i) => n + i.price * i.qty, 0),
    savings: items.reduce((n, i) => n + Math.max(0, i.mrp - i.price) * i.qty, 0),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
