import type { CSSProperties, ReactNode } from "react";

interface SegmentGroupProps {
  label: string;
  count: number;
  selectedIndex: number;
  children: ReactNode;
  className?: string;
}

export function SegmentGroup({ label, count, selectedIndex, children, className }: SegmentGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={["lkz-segment-group", className].filter(Boolean).join(" ")}
      style={{ "--segment-count": count, "--segment-index": selectedIndex } as CSSProperties}
    >
      {children}
    </div>
  );
}
