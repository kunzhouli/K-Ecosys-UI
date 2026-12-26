"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

export type SelectOption = {
  label: string;
  value: string;
  description?: string;
};

type SelectMenuProps = {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  className?: string;
  disabled?: boolean;
  menuAlign?: "left" | "right";
  menuClassName?: string;
  placeholder?: string;
  variant?: "surface" | "glass";
};

export function SelectMenu({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
  disabled = false,
  menuAlign = "left",
  menuClassName = "",
  placeholder = "",
  variant = "surface",
}: SelectMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const selected = options.find((option) => option.value === value) ?? options[0];
  const triggerClassName = variant === "glass"
    ? "h-11 rounded-full border-white/18 bg-black/24 px-4 text-white hover:bg-white/12"
    : `h-11 rounded-[var(--r-md)] bg-[color:var(--surface)] px-3 hover:border-[color:var(--accent)] hover:bg-[color:color-mix(in_srgb,var(--accent)_6%,var(--surface-strong))] ${
        isOpen ? "border-[color:var(--accent)]" : "border-[color:var(--border)]"
      }`;
  const menuSurfaceClassName = variant === "glass"
    ? "rounded-[var(--r-md)] border-white/18 bg-zinc-950/92 text-white shadow-2xl backdrop-blur-xl"
    : "rounded-[var(--r-md)] border-[color:color-mix(in_srgb,var(--accent)_28%,var(--border))] bg-[color:var(--surface)] shadow-[var(--shadow-hover)]";
  const optionClassName = variant === "glass"
    ? "hover:bg-white/12 aria-selected:bg-white aria-selected:text-zinc-950"
    : "hover:bg-[color:var(--surface-strong)] aria-selected:bg-[color:color-mix(in_srgb,var(--accent)_13%,var(--surface-strong))] aria-selected:text-[color:var(--accent)] aria-selected:font-medium";

  const focusOption = (index: number) => {
    requestAnimationFrame(() => {
      const items = rootRef.current?.querySelectorAll<HTMLButtonElement>('[role="option"]');
      items?.[index]?.focus();
    });
  };

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={`relative ${className}`}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        disabled={disabled}
        onClick={() => {
          if (!isOpen) focusOption(Math.max(0, options.findIndex((option) => option.value === value)));
          setIsOpen(!isOpen);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setIsOpen(true);
            focusOption(Math.max(0, options.findIndex((option) => option.value === value)));
          }
        }}
        className={`motion-button flex w-full items-center justify-between gap-3 border text-left text-sm disabled:cursor-not-allowed disabled:opacity-40 ${triggerClassName}`}
      >
        <span className="min-w-0 truncate">{selected?.label || placeholder}</span>
        <ChevronDown
          size={16}
          strokeWidth={1.8}
          className={`shrink-0 transition-[transform,color] duration-200 ${
            isOpen
              ? variant === "glass"
                ? "rotate-180"
                : "rotate-180 text-[color:var(--accent)]"
              : variant === "glass"
                ? ""
                : "text-[color:var(--muted)]"
          }`}
          aria-hidden="true"
          suppressHydrationWarning
        />
      </button>
      {isOpen && !disabled && (
        <div
          className={`select-menu-enter absolute top-[calc(100%+6px)] z-30 max-h-[min(60dvh,24rem)] min-w-full overflow-x-hidden overflow-y-auto overscroll-contain border p-1 ${menuSurfaceClassName} ${
            menuAlign === "right" ? "right-0" : "left-0"
          } ${menuClassName}`}
        >
          <div id={menuId} role="listbox" aria-label={ariaLabel} className="grid gap-1">
            {options.map((option, index) => (
              <button
                key={option.value}
                type="button"
                role="option"
                tabIndex={-1}
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                    event.preventDefault();
                    focusOption((index + (event.key === "ArrowDown" ? 1 : options.length - 1)) % options.length);
                  } else if (event.key === "Home" || event.key === "End") {
                    event.preventDefault();
                    focusOption(event.key === "Home" ? 0 : options.length - 1);
                  } else if (event.key === "Escape") {
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }
                }}
                className={`motion-button flex min-h-11 min-w-0 items-center justify-between gap-2 rounded-[var(--r-sm)] px-3 py-2 text-left text-sm ${optionClassName}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block">{option.label}</span>
                  {option.description && (
                    <span className="mt-0.5 block truncate text-xs opacity-60">
                      {option.description}
                    </span>
                  )}
                </span>
                {option.value === value && (
                  <Check size={15} strokeWidth={2} className="shrink-0" aria-hidden="true" suppressHydrationWarning />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
