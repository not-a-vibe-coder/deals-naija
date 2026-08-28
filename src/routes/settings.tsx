import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { AccountLayout, Panel } from "@/components/layout/AccountLayout";
import { AppLink } from "@/components/common/AppLink";

export const Route = createFileRoute("/settings")({
  component: Settings,
  head: () => ({ meta: [{ title: "Settings — NaijaDeals" }] }),
});

const TOGGLES = [
  {
    id: "deals",
    label: "Deal and campaign emails",
    body: "Flash deals, seasonal campaigns and vendor offers.",
    initial: true,
  },
  {
    id: "orders",
    label: "Order and delivery alerts",
    body: "Dispatch, out-for-delivery and delivered notifications.",
    initial: true,
  },
  {
    id: "analytics",
    label: "Analytics cookies",
    body: "Helps us see which parts of the marketplace get used.",
    initial: false,
  },
];

function Settings() {
  const [state, setState] = useState<Record<string, boolean>>(
    Object.fromEntries(TOGGLES.map((t) => [t.id, t.initial])),
  );

  return (
    <AccountLayout
      title="Settings"
      description="Preferences, notifications and privacy. Changes apply across every NaijaDeals service."
    >
      <Panel title="Preferences">
        <dl className="divide-y divide-border">
          <Row label="Language" value="English (Nigeria)" />
          <Row label="Currency" value="Naira (NGN)" hint="All prices are charged in naira." />
          <Row label="Default department" value="All categories" />
        </dl>
      </Panel>

      <Panel title="Notifications & privacy" description="Consent can be withdrawn at any time.">
        <ul className="divide-y divide-border">
          {TOGGLES.map((toggle) => (
            <li key={toggle.id} className="flex items-start justify-between gap-4 py-4 first:pt-0">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{toggle.label}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{toggle.body}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state[toggle.id]}
                aria-label={toggle.label}
                onClick={() => setState((s) => ({ ...s, [toggle.id]: !s[toggle.id] }))}
                className={cn(
                  "relative h-6 w-11 shrink-0 rounded-sm transition-colors",
                  state[toggle.id] ? "bg-forest" : "bg-border",
                )}
              >
                <span
                  className={cn(
                    "absolute top-0.5 h-5 w-5 rounded-sm transition-transform duration-150 ease-linear",
                    state[toggle.id]
                      ? "translate-x-[1.375rem] bg-[#0A0A0A]"
                      : "translate-x-0.5 bg-[#8A8A82]",
                  )}
                />
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Your data" description="Requests are answered within 30 days.">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-sm border border-border px-5 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
          >
            Download my data
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-sm border border-border px-5 text-sm font-bold text-destructive transition hover:border-destructive"
          >
            Delete my account
          </button>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Read the{" "}
          <AppLink
            to="/info/privacy"
            className="font-semibold text-forest underline underline-offset-2"
          >
            privacy policy
          </AppLink>{" "}
          and{" "}
          <AppLink
            to="/info/cookies"
            className="font-semibold text-forest underline underline-offset-2"
          >
            cookie policy
          </AppLink>
          .
        </p>
      </Panel>
    </AccountLayout>
  );
}

function Row({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 first:pt-0">
      <dt className="min-w-0">
        <span className="block text-sm text-ink">{label}</span>
        {hint ? <span className="mt-0.5 block text-xs text-muted-foreground">{hint}</span> : null}
      </dt>
      <dd className="shrink-0 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}
