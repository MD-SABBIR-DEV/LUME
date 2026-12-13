"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // -------------------- START: Cart State --------------------
  const [items, setItems] = useState([]);
  const [savedItems, setSavedItems] = useState([]);
  const [promoCode, setPromoCode] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);
  const [loaded, setLoaded] = useState(false);
  // -------------------- END: Cart State --------------------

  // -------------------- START: LocalStorage Load Logic --------------------
  // page খুললে আগের cart ফিরিয়ে আনো
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("lume-cart"));
      if (saved) {
        setItems(saved.items || []);
        setSavedItems(saved.savedItems || []);
        setPromoCode(saved.promoCode || "");
        setGiftWrap(saved.giftWrap || false);
      }
    } catch {}
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  // -------------------- END: LocalStorage Load Logic --------------------

  // -------------------- START: LocalStorage Save Logic --------------------
  useEffect(() => {
    if (!loaded) return; // load হওয়ার আগে সেভ করলে আগের cart মুছে যাবে
    localStorage.setItem(
      "lume-cart",
      JSON.stringify({ items, savedItems, promoCode, giftWrap }),
    );
  }, [items, savedItems, promoCode, giftWrap, loaded]);
  // -------------------- END: LocalStorage Save Logic --------------------

  // -------------------- START: Add To Cart Logic --------------------
  // একই product কিন্তু আলাদা color/size হলে আলাদা row হবে, তাই key-তে তিনটাই আছে
  const addToCart = (product, { color, size, quantity = 1 }) => {
    const key = `${product.id}-${color}-${size}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          badge: product.badge,
          color,
          size,
          quantity,
        },
      ];
    });
  };
  // -------------------- END: Add To Cart Logic --------------------

  // -------------------- START: Update / Remove Logic --------------------
  const updateQuantity = (key, quantity) =>
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    );

  const removeItem = (key) =>
    setItems((prev) => prev.filter((item) => item.key !== key));

  const saveForLater = (key) => {
    const item = items.find((i) => i.key === key);
    if (!item) return;
    setSavedItems((prev) => [...prev.filter((i) => i.key !== key), item]);
    removeItem(key);
  };

  const moveToCart = (key) => {
    const item = savedItems.find((i) => i.key === key);
    if (!item) return;
    setSavedItems((prev) => prev.filter((i) => i.key !== key));
    setItems((prev) => [...prev.filter((i) => i.key !== key), item]);
  };
  // -------------------- END: Update / Remove Logic --------------------

  // -------------------- START: Promo Logic --------------------
  const applyPromo = (code) => {
    if (code.trim().toUpperCase() === "LUME15") {
      setPromoCode("LUME15");
      return true;
    }
    return false;
  };
  // -------------------- END: Promo Logic --------------------

  // -------------------- START: Clear Cart Logic --------------------
  const clearCart = () => {
    setItems([]);
    setPromoCode("");
    setGiftWrap(false);
  };
  // -------------------- END: Clear Cart Logic --------------------

  // -------------------- START: Totals Logic --------------------
  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const discount = promoCode === "LUME15" ? subtotal * 0.15 : 0;
    const tax = subtotal * 0.08;
    const shipping = items.length === 0 || subtotal >= 75 ? 0 : 9;
    const gift = giftWrap && items.length ? 6 : 0;
    const total = subtotal - discount + tax + shipping + gift;
    return { subtotal, count, discount, tax, shipping, gift, total };
  }, [items, promoCode, giftWrap]);
  // -------------------- END: Totals Logic --------------------

  return (
    <CartContext.Provider
      value={{
        items,
        savedItems,
        promoCode,
        giftWrap,
        setGiftWrap,
        addToCart,
        updateQuantity,
        removeItem,
        saveForLater,
        moveToCart,
        applyPromo,
        clearCart,
        ...totals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// -------------------- START: useCart Hook --------------------
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
// -------------------- END: useCart Hook --------------------
