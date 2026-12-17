export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-elegant ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="size-full">
        <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round">
          <rect x="14" y="14" width="14" height="14" rx="3" />
          <rect x="36" y="14" width="14" height="14" rx="3" />
          <rect x="14" y="36" width="14" height="14" rx="3" />
        </g>
        <g fill="currentColor">
          <rect x="35" y="35" width="7" height="7" rx="1.5" />
          <rect x="45" y="45" width="7" height="7" rx="1.5" />
          <rect x="45" y="35" width="7" height="3.5" rx="1.5" />
          <rect x="35" y="46" width="3.5" height="6" rx="1.5" />
        </g>
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="text-lg font-extrabold tracking-tight text-foreground">
        QR <span className="text-gradient">NOVA</span>
      </span>
    </span>
  );
}
