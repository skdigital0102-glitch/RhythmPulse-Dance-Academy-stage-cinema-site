// src/components/FeeTiersSection.jsx
import { Check } from "lucide-react";

export function FeeTiersSection({ tiers, onSelectTier }) {
  return (
    <section
      id="fees"
      className="border-y border-[#FAE8FF]/10 bg-[#FDF4FF] py-16 text-[#140B1E] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#C026D3]">
            Transparent Memberships
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-4xl">
            Fee Tiers
          </h2>
          <p className="mt-3 text-sm text-[#140B1E]/75">
            Start with a single drop-in pass or lock a monthly track with
            showcase reels.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl p-7 ${
                tier.featured
                  ? "bg-[#140B1E] text-[#FDF4FF] ring-2 ring-[#C026D3]"
                  : "border border-[#140B1E]/15 bg-[#FAE8FF]/60 text-[#140B1E]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                      tier.featured
                        ? "bg-[#F43F5E] text-white"
                        : "bg-[#140B1E]/10 text-[#140B1E]"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-extrabold">
                    {tier.price}
                  </span>
                  <span className="text-xs opacity-75">{tier.cadence}</span>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C026D3]" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(`${tier.name} — ${tier.price}`)}
                className={`mt-8 w-full rounded-full py-3 text-sm font-semibold transition ${
                  tier.featured
                    ? "bg-[#C026D3] text-white hover:bg-[#F43F5E]"
                    : "bg-[#140B1E] text-[#FDF4FF] hover:bg-[#C026D3]"
                }`}
              >
                Choose {tier.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}