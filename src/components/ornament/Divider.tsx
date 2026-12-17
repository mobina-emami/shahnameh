/** Section divider: a khatam star between two tapering gold rules. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-gold ${className}`} role="separator">
      <span className="h-px flex-1 bg-gradient-to-l from-gold/80 to-transparent" />
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          d="M12 1l3 5.5 6 -1.5 -1.5 6 5.5 3 -5.5 3 1.5 6 -6 -1.5 -3 5.5 -3 -5.5 -6 1.5 1.5 -6 -5.5 -3 5.5 -3 -1.5 -6 6 1.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-r from-gold/80 to-transparent" />
    </div>
  );
}
