const ITEMS = [
  "HIP-HOP CYPHER",
  "CONTEMPORARY FLOW",
  "SECUNDERABAD SANGEET",
  "HEELS PRECISION",
  "SPRUNG MAPLE FLOORS",
  "WEEKLY REEL SHOOTS",
];

export function BeatMarquee() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="overflow-hidden border-y border-[#FAE8FF]/15 bg-[#C026D3]/15 py-3">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {loop.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="font-display flex items-center gap-8 text-xs font-bold tracking-widest text-[#FDF4FF]"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
          </span>
        ))}
      </div>
    </div>
  );
}