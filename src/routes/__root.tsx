import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "../components/CartProvider";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl tracking-[-0.04em] text-forest">404</p>
        <h1 className="mt-4 font-display text-xl text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          That page has moved or never existed. The marketplace is still open.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-sm bg-forest px-6 text-sm font-bold text-cream transition hover:bg-forest-deep"
          >
            Go home
          </Link>
          <Link
            to="/shop"
            className="inline-flex h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
          >
            Browse the shop
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl tracking-tight text-ink">
          This page didn&rsquo;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try again or head back to the marketplace.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-11 items-center justify-center rounded-sm bg-forest px-6 text-sm font-bold text-cream transition hover:bg-forest-deep"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NaijaDeals — Great finds. Better prices." },
      {
        name: "description",
        content:
          "NaijaDeals is a Nigerian multi-vendor marketplace. Shop trusted deals across electronics, fashion, home, beauty and more, in naira.",
      },
      { name: "author", content: "NaijaDeals" },
      { name: "theme-color", content: "#0A0A0A" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "NaijaDeals" },
      { property: "og:image", content: "/naijadeals-badge.png" },
      { property: "og:image:alt", content: "NaijaDeals" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/naijadeals-badge.png" },
      { name: "twitter:image:alt", content: "NaijaDeals" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Silkscreen:wght@400;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/naijadeals-badge.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/naijadeals-badge.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <Toaster position="bottom-right" richColors closeButton />
      </CartProvider>
    </QueryClientProvider>
  );
}
