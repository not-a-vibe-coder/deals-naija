import {
  Bell,
  Bot,
  Home,
  LayoutGrid,
  LogIn,
  Package,
  Settings,
  ShoppingCart,
  User,
  Wallet,
} from "lucide-react";
import type { ComponentType } from "react";

/**
 * Icon for each account/navigation destination. Kept out of the components so
 * the header, the mobile drawer and the account sidebar all label the same
 * destination with the same glyph.
 */
export const NAV_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  home: Home,
  cart: ShoppingCart,
  ecosystem: LayoutGrid,
  orders: Package,
  wallet: Wallet,
  account: User,
  aura: Bot,
  bell: Bell,
  settings: Settings,
  login: LogIn,
};
