// src/components/ImpactShowcase.jsx
import { IMPACT_STATS } from "../data/academyData";

export function ImpactShowcase() {
  return (
    <section id="impact" className="stage-dot-grid border-b border-white/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6">
        {IMPACT_STATS.map((item, idx) => (
          <div
            key={item.headline}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#110D18]/90 px-6 py-14 text-center sm:py-20"
          >
            {/* Giant Masked Backdrop Numeral */}
            <p
              aria-hidden="true"
              className={`font-display pointer-events-none select-none bg-gradient-to-r ${item.accent} bg-clip-text text-7xl font-extrabold tracking-tighter text-transparent opacity-30 sm:text-[150px]`}
            >
              {item.bigWord}
            </p>

            {/* Foreground Crisp Editorial Headline */}
            <div className="-mt-8 sm:-mt-16">
              <p className="text-[11px] font-bold tracking-[0.26em] text-[#F59E0B] uppercase">
                0{idx + 1} · Studio Legacy
              </p>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-white sm:text-4xl">
                {item.headline}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">
                {item.sub}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}