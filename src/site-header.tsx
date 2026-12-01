import type { ReactNode } from "react";

export function SiteHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <header className={["lkz-card lkz-card-lg lkz-header", className].filter(Boolean).join(" ")}>{children}</header>;
}
