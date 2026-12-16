type MarkProps = { className?: string; dark?: boolean; title?: string; leafStroke?: string };

/** Sahaj FinGrow mark: three rising bars with a marigold leaf. */
export function Mark({ className, dark, title, leafStroke }: MarkProps) {
  const bar = dark ? "#3FC79A" : "#0F7B5F";
  return (
    <svg viewBox="0 0 128 128" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <rect className="mk-bar" x="10" y="70" width="24" height="46" rx="12" fill={bar} />
      <rect className="mk-bar" x="44" y="50" width="24" height="66" rx="12" fill={bar} />
      <rect className="mk-bar" x="78" y="30" width="24" height="86" rx="12" fill={bar} />
      <g className="mk-leaf">
        <path d="M90 36 C 89 16 105 4 124 4 C 124 24 110 38 90 36 Z" fill="#F2A23A" />
        {leafStroke && <path d="M94 32 L 116 12" stroke={leafStroke} strokeWidth="3" strokeLinecap="round" fill="none" />}
      </g>
    </svg>
  );
}

/** Sahaj Lens mark: magnifier over rising bars, with the leaf breaking through. */
export function LensMark({ className, title, simple }: { className?: string; title?: string; simple?: boolean }) {
  return (
    <svg viewBox="0 0 128 128" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx="56" cy="56" r="40" fill="none" stroke="#2450A6" strokeWidth="12" />
      <line x1="86" y1="86" x2="114" y2="114" stroke="#2450A6" strokeWidth="14" strokeLinecap="round" />
      {!simple && (
        <>
          <rect x="34" y="62" width="11" height="20" rx="5.5" fill="#2450A6" />
          <rect x="50.5" y="50" width="11" height="32" rx="5.5" fill="#2450A6" />
          <rect x="67" y="38" width="11" height="44" rx="5.5" fill="#2450A6" />
          <path d="M72.5 41 C 72 28 82 18 96 18 C 96 31 86 41 72.5 41 Z" fill="#F2A23A" />
        </>
      )}
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wm">
      Sahaj <b>FinGrow</b>
    </span>
  );
}
