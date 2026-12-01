import { Activity } from "lucide-react";
import type { ReactNode } from "react";

interface SiteFooterProps {
  copyright: ReactNode;
  version: string;
  author?: { name: string; href: string; newTab?: boolean };
  className?: string;
}

export function SiteFooter({
  copyright,
  version,
  author = { name: "Kaiden", href: "https://www.lkz.li", newTab: true },
  className,
}: SiteFooterProps) {
  return (
    <footer className={["lkz-card lkz-footer", className].filter(Boolean).join(" ")}>
      <div className="lkz-footer-content">
        <div className="lkz-footer-credit">
          <Activity size={16} strokeWidth={1.8} aria-hidden="true" suppressHydrationWarning />
          <span className="lkz-footer-copyright">{copyright}</span>
          <span className="lkz-footer-author">
            Made by{" "}
            <a
              href={author.href}
              target={author.newTab ? "_blank" : undefined}
              rel={author.newTab ? "noopener noreferrer" : "noreferrer"}
              translate="no"
            >
              {author.name}
            </a>
          </span>
        </div>
        <span className="lkz-footer-version" translate="no">{version}</span>
      </div>
    </footer>
  );
}
