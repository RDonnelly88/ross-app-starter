/** A lit match. It never goes out, though it holds still for anybody who's asked things not to move. */
export function Match({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 220" aria-hidden className={className}>
      <path d="M60 212V98" stroke="#e9b57c" strokeWidth="13" strokeLinecap="round" />
      <path d="M60 130V98" stroke="#5a2c17" strokeWidth="13" strokeLinecap="round" />
      <g className="flicker">
        <path
          d="M60 8c6 26 38 42 38 76 0 24-17 40-38 40S22 108 22 84c0-18 12-26 16-44 8 6 11 13 11 21 9-12 13-30 11-53Z"
          fill="#ff6a13"
        />
        <path
          d="M61 52c3 15 19 23 19 41 0 14-9 23-20 23s-20-9-20-22c0-12 9-16 11-28 5 4 7 8 7 13 4-7 5-17 3-27Z"
          fill="#ffd23f"
        />
      </g>
    </svg>
  );
}
