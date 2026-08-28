import { createFileRoute } from "@tanstack/react-router";
import { PackageCheck, Tag, Truck, Wallet } from "lucide-react";

import { AccountLayout, Panel } from "@/components/layout/AccountLayout";
import { AppLink } from "@/components/common/AppLink";

export const Route = createFileRoute("/notifications")({
  component: Notifications,
  head: () => ({ meta: [{ title: "Notifications — NaijaDeals" }] }),
});

const FEED = [
  {
    icon: Truck,
    tone: "spark" as const,
    title: "Order ND-2026-04812 is out for delivery",
    body: "Arriving Thursday between 9am and 5pm. Have your ID ready for the 18+ item.",
    when: "2 hours ago",
    to: "/orders",
  },
  {
    icon: Tag,
    tone: "spark" as const,
    title: "Flash deals: up to 60% off electronics",
    body: "Earbuds, power banks and smart watches are discounted for the next three hours.",
    when: "Today, 08:00",
    to: "/deals",
  },
  {
    icon: PackageCheck,
    tone: "forest" as const,
    title: "Order ND-2026-04533 delivered",
    body: "Escrow released to Sleep Haven. You have until 21 August to start a return.",
    when: "14 August",
    to: "/orders",
  },
  {
    icon: Wallet,
    tone: "forest" as const,
    title: "Wallet is ready",
    body: "Top up once and check out across every NaijaDeals service without re-entering a card.",
    when: "10 August",
    to: "/wallet",
  },
];

function Notifications() {
  return (
    <AccountLayout
      title="Notifications"
      description="Order updates, delivery alerts and deals, in one feed across every service."
    >
      <Panel title="Recent" description="Sample feed for this build.">
        <ul className="divide-y divide-border">
          {FEED.map((item) => (
            <li key={item.title}>
              <AppLink
                to={item.to}
                className="flex gap-3.5 py-4 transition-colors first:pt-0 hover:bg-muted/50"
              >
                <span
                  className={
                    item.tone === "spark"
                      ? "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-spark text-cream"
                      : "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-forest-tint text-forest"
                  }
                >
                  <item.icon className="h-4.5 w-4.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-ink">{item.title}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{item.body}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{item.when}</span>
                </span>
              </AppLink>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        title="What you get notified about"
        description="Change any of these in Settings once you are signed in."
      >
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            "Order and delivery updates",
            "Deals and campaigns",
            "Wallet activity",
            "Vendor replies",
          ].map((label) => (
            <li
              key={label}
              className="flex items-center justify-between rounded-xl border border-border px-4 py-3 text-sm"
            >
              <span className="text-ink">{label}</span>
              <span className="text-xs font-bold text-forest">On</span>
            </li>
          ))}
        </ul>
      </Panel>
    </AccountLayout>
  );
}
