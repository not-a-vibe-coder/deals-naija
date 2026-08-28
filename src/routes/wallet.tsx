import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownLeft, ArrowUpRight, Landmark, Plus } from "lucide-react";

import { nairaExact } from "@/lib/format";
import { AccountLayout, Panel } from "@/components/layout/AccountLayout";
import { Spark } from "@/components/brand/NaijaLogo";

export const Route = createFileRoute("/wallet")({
  component: WalletPage,
  head: () => ({ meta: [{ title: "Wallet — NaijaDeals" }] }),
});

const METHODS = [
  { label: "Bank transfer", detail: "Instant, no fee" },
  { label: "Card top-up", detail: "Visa, Mastercard, Verve" },
  { label: "USSD", detail: "Dial from any Nigerian bank" },
];

function WalletPage() {
  return (
    <AccountLayout
      title="Wallet"
      description="One balance across every NaijaDeals service. Refunds land here first, and pay out to your bank on request."
    >
      <section className="relative overflow-hidden rounded-2xl bg-forest p-6 sm:p-7">
        <span
          aria-hidden="true"
          className="spark-field-ink pointer-events-none absolute inset-0 opacity-[0.35]"
        />
        <p className="relative text-xs font-bold tracking-[0.14em] text-ink/70 uppercase">
          Available balance
        </p>
        <p className="tabular relative mt-2 font-display text-4xl tracking-[-0.03em] text-ink sm:text-5xl">
          {nairaExact(0)}
        </p>
        <p className="relative mt-2 text-sm text-ink/70">
          No funds yet. Top up to check out faster and to hold refunds in naira.
        </p>

        <div className="relative mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            className="text-forest inline-flex h-11 items-center gap-2 rounded-sm bg-black px-5 text-sm font-bold transition-all duration-150 ease-linear hover:translate-y-[-2px]"
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
            Add funds
          </button>
          <button
            type="button"
            disabled
            className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-sm border border-black/30 px-5 text-sm font-bold text-black/45"
          >
            <Landmark className="h-4 w-4" />
            Withdraw to bank
          </button>
        </div>
      </section>

      <Panel
        title="Top-up methods"
        description="Funds clear immediately on bank transfer and USSD."
      >
        <ul className="divide-y divide-border">
          {METHODS.map((method) => (
            <li
              key={method.label}
              className="flex items-center justify-between gap-4 py-3 first:pt-0"
            >
              <div>
                <p className="text-sm font-medium text-ink">{method.label}</p>
                <p className="text-xs text-muted-foreground">{method.detail}</p>
              </div>
              <button
                type="button"
                className="inline-flex h-9 items-center rounded-sm border border-border px-4 text-xs font-bold text-ink transition hover:border-forest hover:text-forest"
              >
                Select
              </button>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Transactions" description="Top-ups, refunds and payouts appear here.">
        <div className="rounded-xl border border-dashed border-border px-5 py-10 text-center">
          <span className="mx-auto flex w-fit items-center gap-1 text-muted-foreground">
            <ArrowDownLeft className="h-4 w-4" />
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <p className="mt-3 text-sm font-semibold text-ink">No transactions yet</p>
          <p className="mx-auto mt-1 max-w-xs text-xs text-muted-foreground">
            Your first top-up or refund will show here with its reference and status.
          </p>
        </div>
      </Panel>
    </AccountLayout>
  );
}
