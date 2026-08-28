import { Link, useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { naira } from "@/lib/format";
import { CATEGORIES, CATEGORY_LABEL, searchSuggestions } from "@/data/catalog";
import { ProductArt } from "@/components/product/ProductArt";

/**
 * The marketplace's primary action.
 *
 * Submitting always lands on /shop with the query in the URL, so a search is
 * shareable, back-button friendly, and identical whether it came from the
 * desktop bar, the mobile overlay or a category chip. The suggestion list is a
 * real listbox: arrow keys move, Enter opens, Escape closes.
 */
export function SearchField({
  className,
  autoFocus = false,
  onSubmitted,
  tone = "onDark",
  showDepartment = false,
  initialQuery = "",
  initialCategory = "all",
}: {
  className?: string;
  autoFocus?: boolean;
  onSubmitted?: () => void;
  tone?: "onDark" | "onLight";
  /** Desktop only: the department select that makes the field feel catalogue-aware. */
  showDepartment?: boolean;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const navigate = useNavigate();
  const listId = useId();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions = open ? searchSuggestions(query) : [];

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const go = (q: string) => {
    setOpen(false);
    setActive(-1);
    navigate({
      to: "/shop",
      search: { q: q.trim() || undefined, category: category === "all" ? undefined : category },
    });
    onSubmitted?.();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      setActive(-1);
      return;
    }
    if (!suggestions.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      const picked = suggestions[active];
      setOpen(false);
      navigate({ to: "/product/$id", params: { id: picked.id } });
      onSubmitted?.();
    }
  };

  const onLight = tone === "onLight";

  return (
    <form
      ref={rootRef}
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        go(query);
      }}
      className={cn("relative w-full", className)}
    >
      <div
        className={cn(
          "flex h-11 w-full items-center overflow-hidden rounded-sm bg-card ring-1 transition",
          onLight ? "ring-border focus-within:ring-forest" : "ring-border focus-within:ring-spark",
        )}
      >
        {showDepartment ? (
          <>
            <label htmlFor={`${listId}-dept`} className="sr-only">
              Search in department
            </label>
            <select
              id={`${listId}-dept`}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-full shrink-0 cursor-pointer border-0 bg-transparent pl-4 pr-2 text-xs font-semibold text-ink-soft focus:outline-none"
            >
              <option value="all">All</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="h-5 w-px shrink-0 bg-border" />
          </>
        ) : null}

        <label htmlFor={`${listId}-input`} className="sr-only">
          Search products and services
        </label>
        <input
          id={`${listId}-input`}
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder="Search products, services..."
          autoComplete="off"
          role="combobox"
          aria-expanded={suggestions.length > 0}
          aria-controls={`${listId}-list`}
          aria-autocomplete="list"
          className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm text-ink placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />

        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-sm text-muted-foreground hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}

        <button
          type="submit"
          className="m-1 grid h-9 w-11 shrink-0 place-items-center rounded-sm bg-spark text-cream transition hover:bg-spark-deep"
        >
          <Search className="h-4.5 w-4.5" strokeWidth={2.5} />
          <span className="sr-only">Search</span>
        </button>
      </div>

      {suggestions.length > 0 ? (
        <ul
          id={`${listId}-list`}
          role="listbox"
          aria-label="Search suggestions"
          className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-xl border border-border bg-popover py-1.5 "
        >
          {suggestions.map((product, index) => (
            <li key={product.id} role="option" aria-selected={index === active}>
              <Link
                to="/product/$id"
                params={{ id: product.id }}
                onClick={() => {
                  setOpen(false);
                  onSubmitted?.();
                }}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 transition-colors",
                  index === active ? "bg-forest-tint" : "hover:bg-muted",
                )}
              >
                <span className="h-9 w-9 shrink-0 overflow-hidden rounded-md">
                  <ProductArt art={product.art} category={product.category} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="clamp-1 block text-sm font-medium text-ink">{product.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {CATEGORY_LABEL[product.category]}
                  </span>
                </span>
                <span className="tabular shrink-0 text-sm font-semibold text-forest">
                  {naira(product.price)}
                </span>
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => go(query)}
              className="mt-1 w-full border-t border-border px-3 py-2.5 text-left text-sm font-semibold text-forest hover:bg-forest-tint"
            >
              See all results for &ldquo;{query}&rdquo;
            </button>
          </li>
        </ul>
      ) : null}
    </form>
  );
}
