import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./useCart";

const STORAGE_KEY = "codekeep_cart";

function getUnitPrice(product) {
  return Number(
    (
      product.price *
      (1 - (product.discountPercentage || 0) / 100)
    ).toFixed(2)
  );
}

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          item.id != null &&
          typeof item.price === "number" &&
          Number.isFinite(item.price)
      )
      .map((item) => ({
        id: item.id,
        title: item.title || "",
        price: item.price,
        thumbnail: item.thumbnail || "",
        stock: Number.isFinite(item.stock) ? item.stock : 1,
        quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
      }));
  } catch (error) {
    console.log(error);
    return [];
  }
}

export default function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.log(error);
    }
  }, [cartItems]);

  function addToCart(product, quantity = 1) {
    if (!product || product.stock <= 0) return;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const stock = product.stock;

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? {
                ...item,
                stock,
                quantity: Math.min(stock, item.quantity + quantity),
              }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: getUnitPrice(product),
          thumbnail: product.thumbnail || product.images?.[0] || "",
          stock,
          quantity: Math.min(stock, quantity),
        },
      ];
    });
  }

  function removeFromCart(id) {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQuantity(id, quantity) {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = Math.floor(Number(quantity) || 0);
        if (next < 1) return item;
        return { ...item, quantity: Math.min(item.stock, next) };
      })
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  const value = useMemo(() => {
    const totalItems = cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
    const totalPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return {
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
    };
  }, [cartItems]);

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}
