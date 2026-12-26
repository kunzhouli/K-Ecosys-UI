"use client";

import { Check, Copy } from "lucide-react";
import { type ComponentPropsWithoutRef, type ReactNode, forwardRef, useEffect, useRef, useState } from "react";

export const toolInputClass = "lkz-input";
export const toolButtonClass = "motion-button lkz-button";
export const toolPrimaryButtonClass = "motion-button lkz-button lkz-button-primary";
export const toolPillButtonClass = "motion-button lkz-button lkz-button-pill";
export const toolIconButtonClass = "motion-button lkz-icon-button";
export const toolCheckRowClass = "lkz-check-row";

type ToolPanelProps = {
  label?: string;
  title?: string;
  badge?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function ToolPanel({
  label,
  title,
  badge,
  actions,
  children,
  className = "",
}: ToolPanelProps) {
  const hasHeader = Boolean(label || title || badge || actions);

  return (
    <section className={`motion-surface lkz-panel p-4 sm:p-5 ${className}`.trim()}>
      {hasHeader && (
        <header className="mb-4 flex min-w-0 flex-wrap items-center justify-between gap-3 border-b border-[color:var(--border)] pb-3">
          <div className="min-w-0 flex-1">
            {label && (
              <p className="type-meta-label text-[color:var(--accent)]">
                {label}
              </p>
            )}
            {title && (
              <h2 className={`${label ? "mt-1 " : ""}break-words text-lg font-semibold leading-snug tracking-normal`}>
                {title}
              </h2>
            )}
          </div>
          {(badge || actions) && (
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              {badge && <ToolBadge>{badge}</ToolBadge>}
              {actions}
            </div>
          )}
        </header>
      )}
      {children}
    </section>
  );
}

export function ToolBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`lkz-badge type-tech-label ${className}`.trim()}>
      {children}
    </span>
  );
}

type ToolButtonVariant = "secondary" | "primary" | "pill";

type ToolButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: ToolButtonVariant;
};

export const ToolButton = forwardRef<HTMLButtonElement, ToolButtonProps>(function ToolButton(
  { variant = "secondary", className = "", type = "button", ...props },
  ref,
) {
  const variantClass =
    variant === "primary"
      ? toolPrimaryButtonClass
      : variant === "pill"
        ? toolPillButtonClass
        : toolButtonClass;

  return (
    <button
      ref={ref}
      type={type}
      className={`${variantClass} ${className}`.trim()}
      {...props}
    />
  );
});

export const ToolIconButton = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<"button">
>(function ToolIconButton({ className = "", type = "button", ...props }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={`${toolIconButtonClass} ${className}`.trim()}
      {...props}
    />
  );
});

export const ToolInput = forwardRef<
  HTMLInputElement,
  ComponentPropsWithoutRef<"input">
>(function ToolInput({ className = "", ...props }, ref) {
  return (
    <input
      ref={ref}
      className={`lkz-input h-11 text-sm ${className}`.trim()}
      {...props}
    />
  );
});

export const ToolTextarea = forwardRef<
  HTMLTextAreaElement,
  ComponentPropsWithoutRef<"textarea">
>(function ToolTextarea({ className = "", ...props }, ref) {
  return (
    <textarea
      ref={ref}
      className={`lkz-input resize-y p-3 text-sm leading-6 ${className}`.trim()}
      {...props}
    />
  );
});

export function ToolField({
  label,
  hint,
  htmlFor,
  children,
  className = "",
}: {
  label: ReactNode;
  hint?: ReactNode;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  if (htmlFor) {
    return (
      <div className={`grid min-w-0 gap-2 text-sm ${className}`.trim()}>
        <label htmlFor={htmlFor} className="font-medium">
          {label}
        </label>
        {children}
        {hint && <p className="text-xs leading-5 text-[color:var(--muted)]">{hint}</p>}
      </div>
    );
  }

  return (
    <label className={`grid min-w-0 gap-2 text-sm ${className}`.trim()}>
      <span className="font-medium">{label}</span>
      {children}
      {hint && <span className="text-xs leading-5 text-[color:var(--muted)]">{hint}</span>}
    </label>
  );
}

export function ToolEmptyState({
  icon,
  title,
  description,
  action,
  className = "",
}: {
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`lkz-empty-state ${className}`.trim()}>
      <div className="grid max-w-sm place-items-center gap-2">
        {icon && (
          <div className="grid h-10 w-10 place-items-center rounded-[var(--r-sm)] border border-[color:color-mix(in_srgb,var(--accent)_24%,var(--border))] bg-[color:var(--surface)] text-[color:var(--accent)]">
            {icon}
          </div>
        )}
        {title && <p className="break-words text-sm font-medium text-[color:var(--foreground)]">{title}</p>}
        {description && <p className="text-xs leading-5 text-[color:var(--muted)]">{description}</p>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}

export function ToolNotice({
  tone = "neutral",
  role,
  id,
  live,
  children,
  className = "",
}: {
  tone?: "neutral" | "warning" | "danger";
  role?: "alert" | "status";
  id?: string;
  live?: "polite" | "assertive";
  children: ReactNode;
  className?: string;
}) {
  const toneClass =
    tone === "danger"
      ? "lkz-notice-danger"
      : tone === "warning"
        ? "lkz-notice-warning"
        : "text-xs leading-6 text-[color:var(--muted)]";

  return (
    <div
      id={id}
      role={role}
      aria-live={live}
      className={`lkz-notice ${toneClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

type CopyButtonProps = {
  value: string;
  lang: "zh" | "en";
  disabled?: boolean;
  label?: string;
  copiedLabel?: string;
  variant?: ToolButtonVariant;
  onCopy?: () => void;
  className?: string;
};

export function CopyButton({
  value,
  lang,
  disabled = false,
  label,
  copiedLabel,
  variant = "secondary",
  onCopy,
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
    },
    [],
  );

  const copy = async () => {
    if (!value || disabled) {
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      onCopy?.();
      if (resetTimer.current) {
        clearTimeout(resetTimer.current);
      }
      resetTimer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const idleText = label ?? (lang === "zh" ? "复制" : "Copy");
  const activeText = copiedLabel ?? (lang === "zh" ? "已复制" : "Copied");

  return (
    <ToolButton
      variant={variant}
      onClick={() => void copy()}
      disabled={disabled || !value}
      data-copied={copied ? "true" : undefined}
      className={className}
    >
      <span key={copied ? "copied" : "copy"} className="copy-feedback inline-flex items-center gap-1.5" aria-live="polite">
        {copied ? (
          <Check size={variant === "pill" ? 14 : 16} strokeWidth={1.8} aria-hidden="true" suppressHydrationWarning />
        ) : (
          <Copy className="motion-icon" size={variant === "pill" ? 14 : 16} strokeWidth={1.8} aria-hidden="true" suppressHydrationWarning />
        )}
        {copied ? activeText : idleText}
      </span>
    </ToolButton>
  );
}
