import type { ComponentType, ComponentPropsWithRef } from "react";
import { ArrowLeft } from "lucide-react";

type PageShellProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  backHref: string;
  backLabel: string;
  address?: React.ReactNode;
  actions?: React.ReactNode;
  linkComponent?: "a" | ComponentType<ComponentPropsWithRef<"a"> & { href: string }>;
};

export function PageShell({
  title,
  description,
  children,
  backHref,
  backLabel,
  address,
  actions,
  linkComponent: Link = "a",
}: PageShellProps) {
  return (
    <main className="site-page">
      <div className="page-enter mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-6">
        <header className="lkz-card lkz-card-lg lkz-page-header p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--border)] pb-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <Link
                href={backHref}
                aria-label={backLabel}
                className="motion-button group grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] hover:border-[color:var(--accent)] hover:bg-[color:color-mix(in_srgb,var(--accent)_8%,var(--surface-strong))] hover:text-[color:var(--accent)]"
              >
                <ArrowLeft
                  size={16}
                  strokeWidth={1.8}
                  className="transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                  suppressHydrationWarning
                />
              </Link>
              {address}
            </div>
            {actions}
          </div>
          <div className="max-w-3xl">
            <h1 className="text-2xl font-semibold leading-tight tracking-normal sm:text-4xl">
              {title}
            </h1>
            {description && (
              <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[color:var(--muted)] sm:text-base">
                {description}
              </p>
            )}
          </div>
        </header>
        <div className="min-w-0">
          {children}
        </div>
      </div>
    </main>
  );
}
