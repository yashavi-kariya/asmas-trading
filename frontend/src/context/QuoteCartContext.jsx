import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'asmas_quote_cart_v1';

const QuoteCartContext = createContext(null);

function loadStoredItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.id && item.name);
  } catch {
    return [];
  }
}

export function QuoteCartProvider({ children }) {
  const [items, setItems] = useState(loadStoredItems);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addItem = useCallback((product, quantity = 1) => {
    if (!product) return;
    const id = String(product.id || product.slug);
    const qty = Math.max(1, parseInt(quantity, 10) || 1);

    setItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + qty }
            : item,
        );
      }
      return [
        ...prev,
        {
          id,
          slug: product.slug || id,
          name: product.name || product.title || 'Industrial Supply Item',
          sku: product.sku || '',
          categoryName: product.categoryName || product.category || 'Industrial Supplies',
          image: product.image || '',
          quantity: qty,
          notes: '',
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    const id = String(productId);
    const parsed = parseInt(quantity, 10);
    if (Number.isNaN(parsed) || parsed <= 0) {
      setItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: parsed } : item)),
    );
  }, []);

  const updateItemNotes = useCallback((productId, notes) => {
    const id = String(productId);
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, notes } : item)),
    );
  }, []);

  const removeItem = useCallback((productId) => {
    const id = String(productId);
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setDrawerOpen((prev) => !prev), []);

  const totalItemsCount = items.length;
  const totalUnitsCount = useMemo(
    () => items.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [items],
  );

  const getItemQuantity = useCallback(
    (productId) => {
      const found = items.find((item) => item.id === String(productId));
      return found ? found.quantity : 0;
    },
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      drawerOpen,
      totalItemsCount,
      totalUnitsCount,
      addItem,
      updateQuantity,
      updateItemNotes,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      getItemQuantity,
    }),
    [
      items,
      drawerOpen,
      totalItemsCount,
      totalUnitsCount,
      addItem,
      updateQuantity,
      updateItemNotes,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      getItemQuantity,
    ],
  );

  return (
    <QuoteCartContext.Provider value={value}>
      {children}
    </QuoteCartContext.Provider>
  );
}

export function useQuoteCart() {
  const ctx = useContext(QuoteCartContext);
  if (!ctx) {
    throw new Error('useQuoteCart must be used within a QuoteCartProvider');
  }
  return ctx;
}
