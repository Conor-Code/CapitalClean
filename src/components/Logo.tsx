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
      <path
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
        <tspan fill="var(--color-accent)">Clean</tspan>
      </text>
    </svg>
  );
}
