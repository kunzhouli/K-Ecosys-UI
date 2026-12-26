"use client";

import type { ComponentType, ComponentPropsWithRef } from "react";
import { useRef, type PointerEvent, type ReactNode } from "react";

type InteractiveToolCardProps = {
  linkComponent?: "a" | ComponentType<ComponentPropsWithRef<"a"> & { href: string }>;
  href: string;
  isExternal: boolean;
  children: ReactNode;
};

type CardBounds = {
  left: number;
  top: number;
  width: number;
  height: number;
};

let reducedMotionQuery: MediaQueryList | null = null;

function prefersReducedMotion() {
  if (typeof window === "undefined") {
    return false;
  }
  reducedMotionQuery ??= window.matchMedia("(prefers-reduced-motion: reduce)");
  return reducedMotionQuery.matches;
}

export function InteractiveToolCard({ href, isExternal, children, linkComponent: Link = "a" }: InteractiveToolCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const boundsRef = useRef<CardBounds | null>(null);

  const captureBounds = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    boundsRef.current = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  };

  const resetPointer = () => {
    boundsRef.current = null;
    const card = cardRef.current;
    if (!card) return;

    card.style.setProperty("--card-rotate-x", "0deg");
    card.style.setProperty("--card-rotate-y", "0deg");
    card.style.setProperty("--card-pointer-opacity", "0");
  };

  const movePointer = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) {
      return;
    }

    const card = event.currentTarget;
    if (!boundsRef.current) {
      const rect = card.getBoundingClientRect();
      boundsRef.current = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };
    }

    const bounds = boundsRef.current;
    if (!bounds.width || !bounds.height) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    card.style.setProperty("--card-rotate-x", `${(-y * 3).toFixed(2)}deg`);
    card.style.setProperty("--card-rotate-y", `${(x * 3).toFixed(2)}deg`);
    card.style.setProperty("--card-pointer-x", `${((x + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty("--card-pointer-y", `${((y + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty("--card-pointer-opacity", "1");
  };

  const className =
    "interactive-tool-card motion-surface group grid min-h-0 grid-rows-[auto_1fr] rounded-[var(--r-card)] border border-[color:var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_95%,transparent)] p-4 shadow-[var(--shadow-sm)] hover:border-[color:var(--accent)] hover:bg-[color:var(--surface-strong)] sm:p-5";

  if (isExternal) {
    return (
      <a
        ref={cardRef}
        href={href}
        target="_blank"
        rel="noreferrer"
        onPointerEnter={captureBounds}
        onPointerMove={movePointer}
        onPointerLeave={resetPointer}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      ref={cardRef}
      href={href}
      onPointerEnter={captureBounds}
      onPointerMove={movePointer}
      onPointerLeave={resetPointer}
      className={className}
    >
      {children}
    </Link>
  );
}
