import { createFileRoute } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { useState } from "react";

import { AccountLayout, Panel } from "@/components/layout/AccountLayout";
import { Spark } from "@/components/brand/NaijaLogo";

export const Route = createFileRoute("/aura")({
  component: Aura,
  head: () => ({ meta: [{ title: "Aura — NaijaDeals" }] }),
});

const PROMPTS = [
  "Find me a power bank under ₦20,000",
  "Which laptop is best for university?",
  "Compare the 43-inch and 55-inch TVs",
  "What is the return window on beauty products?",
];

interface Message {
  from: "aura" | "you";
  text: string;
}

const OPENING: Message[] = [
  {
    from: "aura",
    text: "Hello. I am Aura, the NaijaDeals shopping assistant. Ask me to find a product, compare two listings, or explain how escrow works on an order.",
  },
];

function Aura() {
  const [messages, setMessages] = useState<Message[]>(OPENING);
  const [draft, setDraft] = useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { from: "you", text: trimmed },
      {
        from: "aura",
        text: "Aura is not connected to the marketplace in this build, so I cannot answer that yet. Once live, I will search the catalogue and hand you the listings that actually match.",
      },
    ]);
    setDraft("");
  };

  return (
    <AccountLayout
      title="Aura"
      description="A shopping assistant that reads the catalogue so you do not have to scroll it."
    >
      <Panel title="Chat" description="Preview only - responses are placeholders in this build.">
        <ul className="space-y-3">
          {messages.map((message, index) => (
            <li
              key={index}
              className={message.from === "you" ? "flex justify-end" : "flex items-start gap-3"}
            >
              {message.from === "aura" ? (
                <span className="bg-forest mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-sm">
                  <Spark className="h-4 w-4" color="#0A0A0A" />
                </span>
              ) : null}
              <p
                className={
                  message.from === "you"
                    ? "max-w-[85%] rounded-2xl rounded-br-sm bg-forest px-4 py-2.5 text-sm text-cream"
                    : "max-w-[85%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm text-ink"
                }
              >
                {message.text}
              </p>
            </li>
          ))}
        </ul>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(draft);
          }}
          className="mt-5 flex items-center gap-2"
        >
          <label htmlFor="aura-input" className="sr-only">
            Ask Aura
          </label>
          <input
            id="aura-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask Aura about a product..."
            className="h-11 flex-1 rounded-sm border border-border bg-background px-4 text-sm text-ink placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="submit"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-sm bg-forest text-cream transition hover:bg-forest-deep"
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send</span>
          </button>
        </form>
      </Panel>

      <Panel title="Try asking" description="Examples of what Aura will handle at launch.">
        <ul className="flex flex-wrap gap-2">
          {PROMPTS.map((prompt) => (
            <li key={prompt}>
              <button
                type="button"
                onClick={() => send(prompt)}
                className="rounded-sm border border-border px-3.5 py-2 text-sm text-ink-soft transition hover:border-forest hover:text-forest"
              >
                {prompt}
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </AccountLayout>
  );
}
