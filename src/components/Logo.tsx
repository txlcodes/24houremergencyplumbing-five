export default function Logo({ light = false }: { light?: boolean }) {
  const main = light ? "text-white" : "text-ink";
  const sub = light ? "text-white/70" : "text-stone";

  return (
    <span className="flex items-center gap-3">
      {/* Pipe icon */}
      <svg
        viewBox="0 0 40 40"
        className={`h-9 w-9 ${main}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 36V20a8 8 0 0 1 8-8h2" />
        <path d="M24 6h6v10h-6z" />
        <rect x="10" y="34" width="8" height="3" />
        <path d="M14 24h0M14 28h0" />
      </svg>
      <span className="leading-none">
        <span
          className={`block font-sans text-[11px] tracking-[0.22em] uppercase ${main}`}
          style={{ fontWeight: 500 }}
        >
          24 Hour Emergency Plumber
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span className="h-px w-6 bg-copper-500" />
          <span
            className={`font-display text-base tracking-[0.3em] ${sub}`}
            style={{ fontWeight: 600 }}
          >
            NYC
          </span>
          <span className="h-px w-6 bg-copper-500" />
        </span>
      </span>
    </span>
  );
}
