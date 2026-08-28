import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { CART_STORAGE_KEY, CartContext, type CartLine } from "@/lib/cart-store";
import { getProduct } from "@/data/catalog";

function readStored(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line): line is CartLine =>
          typeof line === "object" &&
          line !== null &&
          typeof (line as CartLine).id === "string" &&
          Number.isFinite((line as CartLine).quantity),
      )
      .filter((line) => getProduct(line.id) !== undefined)
      .map((line) => ({
        id: line.id,
        quantity: Math.max(1, Math.min(20, Math.round(line.quantity))),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Read once on mount. Doing this during render would make the server HTML
  // and the first client paint disagree about the cart badge.
  useEffect(() => {
    setLines(readStored());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Private browsing or a full quota - the cart still works for this session.
    }
  }, [lines, hydrated]);

  const add = useCallback((id: string, quantity = 1) => {
    const product = getProduct(id);
    if (!product) return;
    setLines((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) {
        return current.map((line) =>
          line.id === id ? { ...line, quantity: Math.min(20, line.quantity + quantity) } : line,
        );
      }
      return [...current, { id, quantity: Math.min(20, quantity) }];
    });
    toast.success("Added to cart", { description: product.name });
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) =>
            line.id === id ? { ...line, quantity: Math.min(20, quantity) } : line,
          ),
    );
  }, []);

  const remove = useCallback((id: string) => {
    const product = getProduct(id);
    setLines((current) => current.filter((line) => line.id !== id));
    toast("Removed from cart", { description: product?.name });
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((total, line) => total + line.quantity, 0);
    const subtotal = lines.reduce((total, line) => {
      const product = getProduct(line.id);
      return product ? total + product.price * line.quantity : total;
    }, 0);

    return {
      lines,
      count: hydrated ? count : 0,
      subtotal,
      hydrated,
      add,
      setQuantity,
      remove,
      clear,
      quantityOf: (id: string) => lines.find((line) => line.id === id)?.quantity ?? 0,
    };
  }, [lines, hydrated, add, setQuantity, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
