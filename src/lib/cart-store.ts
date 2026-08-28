import { createContext, useContext } from "react";

/**
 * Cart state contract.
 *
 * There is no backend yet, so the cart lives in React state and is mirrored to
 * localStorage. The context is defined apart from the provider component so
 * fast refresh keeps working and the hook can be imported without pulling a
 * component into the module graph.
 */

export interface CartLine {
  id: string;
  quantity: number;
}

export interface CartApi {
  lines: CartLine[];
  /** Total units in the cart. Zero until the client has hydrated. */
  count: number;
  subtotal: number;
  /** False during SSR and the first paint, so the badge cannot mismatch. */
  hydrated: boolean;
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  quantityOf: (id: string) => number;
}

export const CART_STORAGE_KEY = "naijadeals.cart.v1";

export const CartContext = createContext<CartApi | null>(null);

export function useCart(): CartApi {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
