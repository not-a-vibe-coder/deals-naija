import { Link, useRouterState } from "@tanstack/react-router";
import { Bot, LogIn, Menu, Search, ShoppingCart, Wallet, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { nairaExact } from "@/lib/format";
import { CATEGORIES } from "@/data/catalog";
import { ACCOUNT_NAV } from "@/data/site";
import { useCart } from "@/lib/cart-store";
import { AppLink } from "@/components/common/AppLink";
import { NaijaLogo, NaijaMark, NaijaWordmark, Spark } from "@/components/brand/NaijaLogo";
import { SearchField } from "@/components/layout/SearchField";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NAV_ICONS } from "@/lib/nav-icons";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Promotional strip. Yellow appears as a marker, not as a background wash. */
export function AnnouncementBar() {
  return (
    <div className="bg-[#050505] text-ink">
      <div className="mx-auto flex h-9 max-w-[88rem] items-center justify-center gap-2 px-4 text-xs sm:justify-between sm:px-6">
        <p className="flex items-center gap-2">
          <Spark className="h-3.5 w-3.5 animate-spark" />
          <span className="font-bold text-spark">Flash deals:</span>
          <span className="text-ink/85">up to 60% off electronics</span>
        </p>
        <p className="hidden items-center gap-4 text-ink/70 sm:flex">
          <span>Escrow protected</span>
          <span aria-hidden="true">·</span>
          <span>Pay in Naira</span>
        </p>
      </div>
    </div>
  );
}

function CartButton({ className }: { className?: string }) {
  const { count } = useCart();
  return (
    <Link
      to="/cart"
      className={cn(
        "relative inline-flex items-center gap-2 rounded-sm px-2.5 py-2 text-ink transition hover:bg-[#161616]",
        className,
      )}
    >
      <span className="relative">
        <ShoppingCart className="h-5 w-5" />
        {count > 0 ? (
          <span className="tabular absolute -right-2 -top-2 grid h-4.5 min-w-4.5 place-items-center rounded-sm bg-spark px-1 text-[0.625rem] font-extrabold text-cream">
            {count > 99 ? "99+" : count}
          </span>
        ) : null}
      </span>
      <span className="hidden text-sm font-medium lg:inline">Cart</span>
      <span className="sr-only">{count === 1 ? "1 item in cart" : `${count} items in cart`}</span>
    </Link>
  );
}

function AccountMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex cursor-pointer items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium text-ink transition hover:bg-[#161616] focus:outline-none">
        <LogIn className="h-5 w-5" />
        <span className="hidden xl:inline">Log in</span>
        <span className="xl:hidden">Account</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-2">
        <div className="px-2 pb-2 pt-1">
          <Link
            to="/login"
            className="flex h-10 w-full items-center justify-center rounded-sm bg-forest text-sm font-bold text-cream transition hover:bg-forest-deep"
          >
            Log in
          </Link>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            New here?{" "}
            <Link to="/login" search={{ mode: "register" }} className="font-semibold text-forest">
              Create an account
            </Link>
          </p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs tracking-[0.08em] text-muted-foreground uppercase">
          Your NaijaDeals
        </DropdownMenuLabel>
        {ACCOUNT_NAV.map((item) => {
          const Icon = NAV_ICONS[item.icon];
          return (
            <DropdownMenuItem key={item.to} asChild className="cursor-pointer gap-2.5 py-2">
              <AppLink to={item.to}>
                <Icon className="h-4 w-4 text-ink-soft" />
                <span className="flex-1 text-sm font-medium">{item.label}</span>
              </AppLink>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Category row. Horizontally scrollable on mobile, a plain nav on desktop. */
function CategoryBar() {
  const { pathname, search } = useRouterState({ select: (state) => state.location });
  const current =
    pathname === "/shop" ? ((search as { category?: string }).category ?? "all") : null;

  const chip = (active: boolean) =>
    cn(
      "inline-flex h-9 shrink-0 items-center rounded-sm px-3.5 text-sm font-medium transition-colors",
      active
        ? "bg-forest text-cream"
        : "text-muted-foreground hover:bg-forest-tint hover:text-forest",
    );

  return (
    <nav aria-label="Product categories" className="border-border bg-background border-b">
      <div className="mx-auto max-w-[88rem] px-4 sm:px-6">
        <div className="rail gap-1 py-2" role="list">
          <Link to="/shop" role="listitem" className={chip(current === "all")}>
            All
          </Link>
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to="/shop"
              search={{ category: category.id }}
              role="listitem"
              className={chip(current === category.id)}
            >
              {category.label}
            </Link>
          ))}
          <span aria-hidden="true" className="w-2 shrink-0" />
        </div>
      </div>
    </nav>
  );
}

export function MarketHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const { pathname } = useRouterState({ select: (state) => state.location });

  // Collapse the mobile search overlay whenever navigation happens, otherwise it
  // stays open over the page you just landed on.
  useEffect(() => {
    setMobileSearch(false);
  }, [pathname]);

  return (
    <>
      <AnnouncementBar />

      <header className="sticky top-0 z-40">
        <div className="bg-background border-border border-b">
          <div className="mx-auto max-w-[88rem] px-4 sm:px-6">
            {/* Desktop */}
            <div className="hidden h-16 items-center gap-5 lg:flex">
              <Link to="/" className="shrink-0" aria-label="NaijaDeals home">
                <NaijaLogo markClassName="h-7" wordmarkClassName="text-xl" />
              </Link>

              <SearchField showDepartment className="max-w-2xl flex-1" />

              <div className="ml-auto flex items-center gap-1">
                <Link
                  to="/wallet"
                  className="inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-ink transition hover:bg-[#161616]"
                >
                  <Wallet className="h-5 w-5" />
                  <span className="hidden text-left leading-tight xl:block">
                    <span className="block text-[0.6875rem] text-ink/70">Wallet</span>
                    <span className="tabular block text-sm font-bold text-spark">
                      {nairaExact(0)}
                    </span>
                  </span>
                </Link>

                <Link
                  to="/aura"
                  className="inline-flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium text-ink transition hover:bg-[#161616]"
                >
                  <Bot className="h-5 w-5" />
                  <span className="hidden xl:inline">Aura</span>
                </Link>

                <CartButton />
                <AccountMenu />
              </div>
            </div>

            {/* Mobile */}
            <div className="flex h-14 items-center gap-2 lg:hidden">
              {mobileSearch ? (
                <>
                  <SearchField
                    autoFocus
                    className="flex-1"
                    onSubmitted={() => setMobileSearch(false)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSearch(false);
                      searchTriggerRef.current?.focus();
                    }}
                    className="shrink-0 rounded-sm px-2 py-2 text-sm font-medium text-ink transition hover:bg-[#161616]"
                  >
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close search</span>
                  </button>
                </>
              ) : (
                <>
                  <MobileMenu
                    open={menuOpen}
                    onOpenChange={setMenuOpen}
                    trigger={
                      <button
                        type="button"
                        aria-label="Open menu"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-sm text-ink transition hover:bg-[#161616]"
                      >
                        <Menu className="h-6 w-6" />
                      </button>
                    }
                  />

                  <Link
                    to="/"
                    className="flex min-w-0 items-center gap-2"
                    aria-label="NaijaDeals home"
                  >
                    <NaijaMark className="text-forest h-6 w-auto shrink-0" />
                    <NaijaWordmark className="hidden text-lg sm:inline" />
                  </Link>

                  <div className="ml-auto flex items-center">
                    <button
                      ref={searchTriggerRef}
                      type="button"
                      onClick={() => setMobileSearch(true)}
                      aria-label="Search products and services"
                      aria-expanded={mobileSearch}
                      className="grid h-10 w-10 place-items-center rounded-sm text-ink transition hover:bg-[#161616]"
                    >
                      <Search className="h-5.5 w-5.5" />
                    </button>
                    <CartButton className="px-2" />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <CategoryBar />
      </header>
    </>
  );
}
