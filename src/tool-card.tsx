import type { ComponentType, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { InteractiveToolCard } from "./interactive-tool-card.js";

type ToolCardProps = {
  href: string;
  title: ReactNode;
  code: string;
  icon: ReactNode;
  isExternal?: boolean;
  cardComponent?: ComponentType<{ href: string; isExternal: boolean; children: ReactNode }>;
};

export function ToolCard({
  href,
  title,
  code,
  icon,
  isExternal = false,
  cardComponent: Card = InteractiveToolCard,
}: ToolCardProps) {
  return (
    <Card href={href} isExternal={isExternal}>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[var(--r-sm)] border border-[color:var(--border)] bg-[color:var(--background)] transition-colors duration-200 group-hover:border-[color:color-mix(in_srgb,var(--accent)_42%,var(--border))] group-hover:bg-[color:var(--surface)] group-hover:text-[color:var(--accent)]">
            {icon}
          </span>
          <span translate="no" className="type-tech-label text-[color:var(--muted)] transition-colors duration-200 group-hover:text-[color:var(--accent)]">
            {code}
          </span>
        </div>
        {isExternal ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--border)] px-2.5 py-1 text-[color:var(--muted)] transition-colors duration-200 group-hover:border-[color:color-mix(in_srgb,var(--accent)_42%,var(--border))] group-hover:text-[color:var(--accent)]">
            <span translate="no" className="type-tech-label">EXT</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.8}
              className="motion-arrow-external"
              aria-hidden="true"
              suppressHydrationWarning
            />
          </span>
        ) : (
          <ArrowRight
            size={16}
            strokeWidth={1.8}
            className="motion-arrow text-[color:var(--muted)] group-hover:text-[color:var(--accent)]"
            aria-hidden="true"
            suppressHydrationWarning
          />
        )}
      </div>
      <div className="pt-6">
        <h3 className="text-lg font-semibold tracking-normal sm:text-xl">{title}</h3>
      </div>
    </Card>
  );
}
