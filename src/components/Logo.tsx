export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 32"
      role="img"
      aria-label="CapitalClean"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="4" width="24" height="24" rx="3" fill="var(--color-safety)" />
      <path
        d="M7 16.5 11 20.5 17.5 11.5"
        stroke="var(--color-charcoal)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="23"
        fontFamily="var(--font-archivo), system-ui, sans-serif"
        fontWeight="800"
        fontSize="22"
        letterSpacing="-0.5"
      >
        <tspan fill="var(--color-bone)">Capital</tspan>
        <tspan fill="var(--color-safety)">Clean</tspan>
      </text>
    </svg>
  );
}
