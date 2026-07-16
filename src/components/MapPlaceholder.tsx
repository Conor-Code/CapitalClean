export function MapEmbed({
  label = "Service area map",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-md border border-steel/60 ${className}`}
    >
      <iframe
        title={label}
        src="https://www.google.com/maps?q=Lusk,+Co.+Dublin,+Ireland&output=embed"
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}