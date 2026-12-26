"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

type PageUrlProps = {
  path: string;
  url: string;
  label: string;
  copiedLabel: string;
  inverse?: boolean;
  className?: string;
};

async function writeToClipboard(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  }
}

export function PageUrl({ path, url, label, copiedLabel, inverse = false, className = "" }: PageUrlProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const copyLabel = copied ? copiedLabel : label;

  return (
    <div
      className={`font-mono flex max-w-full items-center gap-1.5 text-xs ${
        inverse ? "text-white/72" : "text-[color:var(--muted)]"
      } ${className}`}
    >
      <span translate="no" className="min-w-0 select-all truncate uppercase tracking-[0.04em]" title={path}>
        {path}
      </span>
      <button
        type="button"
        onClick={async () => {
          if (await writeToClipboard(url)) {
            setCopied(true);
          }
        }}
        aria-label={copyLabel}
        title={copyLabel}
        className={`motion-button inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
          inverse
            ? "text-white/72 hover:bg-white/12 hover:text-white"
            : copied
              ? "text-[color:var(--success)]"
              : "text-[color:var(--muted)] hover:bg-[color:var(--surface-strong)] hover:text-[color:var(--accent)]"
        }`}
      >
        {copied ? (
          <Check size={13} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Copy size={13} strokeWidth={1.8} aria-hidden="true" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? copyLabel : ""}
      </span>
    </div>
  );
}
