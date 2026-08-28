import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { NaijaLogo, Spark } from "@/components/brand/NaijaLogo";
import { Container, SiteShell } from "@/components/layout/SiteShell";
import { ECOSYSTEM_STATEMENT } from "@/data/site";

type Mode = "login" | "register";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { mode?: Mode } => ({
    mode: search.mode === "register" ? "register" : undefined,
  }),
  component: LoginPage,
  head: () => ({ meta: [{ title: "Log in — NaijaDeals" }] }),
});

function LoginPage() {
  const { mode } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active: Mode = mode ?? "login";
  const [submitted, setSubmitted] = useState(false);

  return (
    <SiteShell>
      <Container className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div className="relative hidden lg:block">
            <span
              aria-hidden="true"
              className="spark-field pointer-events-none absolute -top-8 -left-8 h-32 w-32 opacity-[0.18]"
            />
            <div className="bg-forest spark-field-ink relative rounded-sm p-8">
              <NaijaLogo onDark plate markClassName="h-11 w-11" wordmarkClassName="text-2xl" />
              <p className="mt-6 font-display text-2xl leading-tight text-ink">
                One login for shop, eat, book and send.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{ECOSYSTEM_STATEMENT}</p>
              <p className="mt-8 flex items-center gap-2 text-sm text-ink/70">
                <ShieldCheck className="h-4 w-4 text-spark" />
                Escrow protection on every order
              </p>
            </div>
          </div>

          <div>
            <div
              role="tablist"
              aria-label="Login or register"
              className="inline-flex rounded-sm border border-border bg-card p-1"
            >
              {(["login", "register"] as const).map((value) => (
                <button
                  key={value}
                  role="tab"
                  aria-selected={active === value}
                  onClick={() =>
                    navigate({ search: { mode: value === "register" ? "register" : undefined } })
                  }
                  className={cn(
                    "h-9 rounded-sm px-5 text-sm font-bold transition",
                    active === value ? "bg-forest text-cream" : "text-cream-soft hover:text-cream",
                  )}
                >
                  {value === "login" ? "Log in" : "Create account"}
                </button>
              ))}
            </div>

            <h1 className="mt-6 font-display text-3xl tracking-[-0.03em] text-ink">
              {active === "login" ? "Welcome back" : "Join NaijaDeals"}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              {active === "login"
                ? "Log in to see your orders, wallet and saved addresses."
                : "One account covers every service in the ecosystem."}
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-border bg-cream p-5">
                <p className="text-sm font-semibold text-ink">Authentication is not wired up yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  This build has no backend, so nothing was sent. Browse the marketplace in the
                  meantime.
                </p>
                <Link
                  to="/shop"
                  className="mt-4 inline-flex h-10 items-center rounded-sm bg-forest px-5 text-sm font-bold text-cream transition hover:bg-forest-deep"
                >
                  Continue shopping
                </Link>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-6 space-y-4"
              >
                {active === "register" ? (
                  <Field id="name" label="Full name" type="text" autoComplete="name" />
                ) : null}
                <Field
                  id="phone"
                  label="Phone number or email"
                  type="text"
                  autoComplete="username"
                />
                <Field
                  id="password"
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                />

                <button
                  type="submit"
                  className="h-12 w-full rounded-sm bg-forest text-sm font-bold text-cream transition hover:bg-forest-deep"
                >
                  {active === "login" ? "Log in" : "Create account"}
                </button>

                <p className="text-center text-xs text-muted-foreground">
                  By continuing you agree to our{" "}
                  <Link
                    to="/info/$slug"
                    params={{ slug: "terms" }}
                    className="font-semibold text-forest underline underline-offset-2"
                  >
                    terms of service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/info/$slug"
                    params={{ slug: "privacy" }}
                    className="font-semibold text-forest underline underline-offset-2"
                  >
                    privacy policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </SiteShell>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
      />
    </div>
  );
}
