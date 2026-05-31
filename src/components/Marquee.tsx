const items = [
  "Burst Pipes",
  "Drain Cleaning",
  "Sewer Service",
  "Water Heaters",
  "Pipe Repair",
  "24/7 Emergency",
  "Financing Available",
  "Serving All of Brooklyn",
];

export default function Marquee() {
  return (
    <div className="bg-ink py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-8 text-[13px] tracking-[0.2em] uppercase text-paper/80">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-copper-400" />
          </div>
        ))}
      </div>
    </div>
  );
}
