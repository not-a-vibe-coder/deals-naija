import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Pencil } from "lucide-react";

import { AccountLayout, Panel } from "@/components/layout/AccountLayout";

export const Route = createFileRoute("/account")({
  component: AccountPage,
  head: () => ({ meta: [{ title: "Account — NaijaDeals" }] }),
});

const FIELDS = [
  { label: "Full name", value: "Not set" },
  { label: "Phone number", value: "Not set" },
  { label: "Email address", value: "Not set" },
];

function AccountPage() {
  return (
    <AccountLayout
      title="Account"
      description="Your profile, delivery addresses and how vendors reach you about an order."
    >
      <Panel
        title="Not signed in"
        description="Log in to see your profile, saved addresses and order history on this device."
        action={
          <Link
            to="/login"
            className="inline-flex h-10 items-center rounded-sm bg-forest px-5 text-sm font-bold text-cream transition hover:bg-forest-deep"
          >
            Log in
          </Link>
        }
      />

      <Panel title="Profile" description="Shown to vendors only on orders you place.">
        <dl className="divide-y divide-border">
          {FIELDS.map((field) => (
            <div
              key={field.label}
              className="flex items-center justify-between gap-4 py-3 first:pt-0"
            >
              <dt className="text-sm text-muted-foreground">{field.label}</dt>
              <dd className="flex items-center gap-3">
                <span className="text-sm font-medium text-ink">{field.value}</span>
                <button
                  type="button"
                  aria-label={`Edit ${field.label.toLowerCase()}`}
                  className="grid h-8 w-8 place-items-center rounded-sm text-muted-foreground transition hover:bg-muted hover:text-ink"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
              </dd>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel
        title="Delivery addresses"
        description="Add an address once and reuse it across every NaijaDeals service."
      >
        <div className="rounded-xl border border-dashed border-border px-5 py-10 text-center">
          <MapPin className="mx-auto h-5 w-5 text-muted-foreground" />
          <p className="mt-3 text-sm font-semibold text-ink">No saved addresses</p>
          <p className="mx-auto mt-1 max-w-xs text-xs text-muted-foreground">
            You can add one at checkout, or ahead of time so delivery estimates are accurate.
          </p>
          <button
            type="button"
            className="mt-5 inline-flex h-10 items-center rounded-sm border border-border px-5 text-sm font-bold text-ink transition hover:border-forest hover:text-forest"
          >
            Add an address
          </button>
        </div>
      </Panel>
    </AccountLayout>
  );
}
