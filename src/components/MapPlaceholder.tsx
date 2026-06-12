export function MapPlaceholder({
  label = "Service area map",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Placeholder for an embedded ${label.toLowerCase()}`}
      className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-md border border-steel/60 bg-charcoal-lighter ${className}`}
    >
      {/* Decorative grid suggesting a map */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-steel) 1px, transparent 1px), linear-gradient(90deg, var(--color-steel) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(120deg, transparent 40%, var(--color-safety) 49%, var(--color-safety) 51%, transparent 60%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <svg
          className="h-10 w-10 text-safety"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
          />
        </svg>
        <span className="text-sm font-semibold uppercase tracking-wider text-ash">
          {label} — map embed placeholder
        </span>
      </div>
    </div>
  );
}
