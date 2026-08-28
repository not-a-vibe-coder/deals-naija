import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

/**
 * Link for data-driven destinations.
 *
 * Routes listed in `src/data/*` are plain strings, which the router's typed
 * `to` prop cannot narrow. Rather than sprinkle casts through the components,
 * the widening lives here - one place, with the supported props spelled out.
 */
export type AppLinkProps = {
  to: string;
  children?: ReactNode;
  className?: string;
  search?: Record<string, unknown>;
  params?: Record<string, string>;
  activeProps?: { className?: string };
  activeOptions?: { exact?: boolean };
  onClick?: () => void;
  title?: string;
  "aria-label"?: string;
};

/** `Link` re-typed to accept a plain string destination. */
const LooseLink = Link as unknown as (props: AppLinkProps) => React.ReactElement;

export function AppLink(props: AppLinkProps) {
  return <LooseLink {...props} />;
}
