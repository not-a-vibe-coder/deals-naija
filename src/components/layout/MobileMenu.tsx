import { Link } from "@tanstack/react-router";
import { ChevronRight, LogIn, Sparkles, Wallet } from "lucide-react";

import { cn } from "@/lib/utils";
import { AppLink } from "@/components/common/AppLink";
import { nairaExact } from "@/lib/format";
import { CATEGORIES } from "@/data/catalog";
import { ECOSYSTEM } from "@/data/site";
import { useCart } from "@/lib/cart-store";
import { NAV_ICONS } from "@/lib/nav-icons";
import { NaijaLogo } from "@/components/brand/NaijaLogo";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Mobile navigation.
 *
 * Deliberately a superset of the desktop header rather than a different site:
 * the same categories, the same account destinations, the same ecosystem list -
 * just stacked, with tap targets at 44px and up.
 */
const DRAWER_LINKS: { label: string; to: string; icon: keyof typeof NAV_ICONS }[] = [
  { label: "Home", to: "/", icon: "home" },
  { label: "Cart", to: "/cart", icon: "cart" },
  { label: "Ecosystem", to: "/ecosystem", icon: "ecosystem" },
  { label: "Orders", to: "/orders", icon: "orders" },
  { label: "Wallet", to: "/wallet", icon: "wallet" },
  { label: "Account", to: "/account", icon: "account" },
  { label: "Aura", to: "/aura", icon: "aura" },
  { label: "Notifications", to: "/notifications", icon: "bell" },
  { label: "Settings", to: "/settings", icon: "settings" },
];

export function MobileMenu({
  open,
  onOpenChange,
  trigger,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  trigger: React.ReactNode;
}) {
  const { count } = useCart();
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side="left"
        className="flex w-[19rem] max-w-[85vw] flex-col gap-0 overflow-y-auto bg-background p-0"
      >
        <SheetTitle className="sr-only">NaijaDeals menu</SheetTitle>
        <SheetDescription className="sr-only">
          Browse categories, your account and the NaijaDeals ecosystem.
        </SheetDescription>

        <div className="bg-forest px-5 pb-5 pt-6">
          <NaijaLogo markClassName="h-7" wordmarkClassName="text-xl" />
          <Link
            to="/login"
            onClick={close}
            className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-spark text-sm font-bold text-cream transition hover:bg-spark-deep"
          >
            <LogIn className="h-4 w-4" />
            Log in or create account
          </Link>
          <Link
            to="/wallet"
            onClick={close}
            className="mt-3 flex items-center justify-between rounded-xl bg-[#161616] px-3.5 py-2.5 text-ink transition hover:bg-[#161616]"
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              <Wallet className="h-4 w-4" />
              Wallet balance
            </span>
            <span className="tabular text-sm font-bold text-spark">{nairaExact(0)}</span>
          </Link>
        </div>

        <nav aria-label="Categories" className="border-b border-border px-3 py-4">
          <p className="px-2 pb-2 text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase">
            Browse
          </p>
          <Link
            to="/shop"
            onClick={close}
            className="flex min-h-11 items-center justify-between rounded-lg px-2 text-sm font-medium text-ink hover:bg-muted"
          >
            All categories
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to="/shop"
              search={{ category: category.id }}
              onClick={close}
              className="flex min-h-11 items-center justify-between rounded-lg px-2 text-sm font-medium text-ink hover:bg-muted"
            >
              {category.label}
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          ))}
        </nav>

        <nav aria-label="Your account" className="border-b border-border px-3 py-4">
          <p className="px-2 pb-2 text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase">
            You
          </p>
          {DRAWER_LINKS.map((link) => {
            const Icon = NAV_ICONS[link.icon];
            return (
              <AppLink
                key={link.to}
                to={link.to}
                onClick={close}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "bg-forest-tint text-forest" }}
                className="flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium text-ink hover:bg-muted"
              >
                <Icon className="h-4.5 w-4.5 text-ink-soft" />
                {link.label}
                {link.to === "/cart" && count > 0 ? (
                  <span className="tabular ml-auto rounded-sm bg-spark px-2 py-0.5 text-xs font-bold text-cream">
                    {count}
                  </span>
                ) : null}
              </AppLink>
            );
          })}
        </nav>

        <div className="px-5 py-5">
          <p className="pb-3 text-xs font-bold tracking-[0.1em] text-muted-foreground uppercase">
            Ecosystem
          </p>
          <ul className="space-y-1.5">
            {ECOSYSTEM.map((service) => (
              <li key={service.id}>
                {service.to ? (
                  <AppLink
                    to={service.to}
                    onClick={close}
                    className="flex items-center justify-between rounded-lg py-2 text-sm font-semibold text-ink hover:text-forest"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="h-3.5 w-3.5 text-spark" />
                      {service.name}
                    </span>
                    <span className="rounded-sm bg-forest-tint px-2 py-0.5 text-[0.6875rem] font-bold text-forest">
                      Available
                    </span>
                  </AppLink>
                ) : (
                  <div
                    aria-disabled="true"
                    className="flex items-center justify-between rounded-lg py-2 text-sm font-medium text-muted-foreground"
                  >
                    <span>{service.name}</span>
                    <span className="rounded-sm bg-muted px-2 py-0.5 text-[0.6875rem] font-bold">
                      Soon
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </SheetContent>
    </Sheet>
  );
}
