import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** Mock flash-deal window. Real deals would come from the vendor service. */
const START_SECONDS = 2 * 3600 + 59 * 60 + 59; // 02:59:59

function split(total: number) {
  return {
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Counts down from 02:59:59 and loops. Rendering starts from the fixed seed so
 * the server HTML and the first client paint agree; the interval only starts
 * after mount.
 */
export function Countdown({ className, onDark = false }: { className?: string; onDark?: boolean }) {
  const [remaining, setRemaining] = useState(START_SECONDS);

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining((current) => (current <= 1 ? START_SECONDS : current - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const { hours, minutes, seconds } = split(remaining);

  return (
    <div
      className={cn("flex items-center gap-1.5", className)}
      role="timer"
      aria-live="off"
      aria-label={`Flash deals end in ${hours} hours ${minutes} minutes ${seconds} seconds`}
    >
      <Cell value={pad(hours)} onDark={onDark} />
      <Colon onDark={onDark} />
      <Cell value={pad(minutes)} onDark={onDark} />
      <Colon onDark={onDark} />
      <Cell value={pad(seconds)} onDark={onDark} />
    </div>
  );
}

function Cell({ value, onDark }: { value: string; onDark: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "tabular grid h-8 min-w-9 place-items-center rounded-md px-1.5 text-sm font-extrabold",
        onDark ? "bg-cream text-ink" : "bg-[#050505] text-ink",
      )}
    >
      {value}
    </span>
  );
}

function Colon({ onDark }: { onDark: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn("text-sm font-bold", onDark ? "text-ink/70" : "text-ink/50")}
    >
      :
    </span>
  );
}
