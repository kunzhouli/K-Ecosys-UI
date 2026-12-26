type CornerFrameProps = {
  children: React.ReactNode;
  className?: string;
};

export function CornerFrame({ children, className = "" }: CornerFrameProps) {
  return (
    <div className={`relative border border-[color:var(--border)] ${className}`}>
      <span aria-hidden="true" className="font-mono absolute -left-1.5 -top-3 text-xs text-[color:var(--muted)]">+</span>
      <span aria-hidden="true" className="font-mono absolute -right-1.5 -top-3 text-xs text-[color:var(--muted)]">+</span>
      <span aria-hidden="true" className="font-mono absolute -bottom-3 -left-1.5 text-xs text-[color:var(--muted)]">+</span>
      <span aria-hidden="true" className="font-mono absolute -bottom-3 -right-1.5 text-xs text-[color:var(--muted)]">+</span>
      {children}
    </div>
  );
}
