import { useCallback, useEffect, useState } from 'react';
import type { CartItem, Product } from '../types';

const CART_STORAGE_KEY = 'srirangam_home_foods_order_bag_v1';

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.key === 'string' &&
        typeof item.productId === 'string' &&
        typeof item.nameEn === 'string' &&
        typeof item.nameTe === 'string' &&
        typeof item.pack === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => readStoredCart());
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [items]);

  const addItem = useCallback((product: Product, pack: string, quantity: number) => {
    const safeQty = Math.max(1, Math.min(99, quantity));
    const key = `${product.id}__${pack}`;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key
            ? { ...entry, quantity: Math.min(99, entry.quantity + safeQty) }
            : entry
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          nameEn: product.nameEn,
          nameTe: product.nameTe,
          pack,
          quantity: safeQty,
          unitPrice: product.prices?.[pack],
          image: product.image,
        },
      ];
    });
    setLastAddedKey(key);
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items,
    totalUnits,
    lastAddedKey,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
