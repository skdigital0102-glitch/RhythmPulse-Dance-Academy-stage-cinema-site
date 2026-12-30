// src/components/WorkshopGrid.jsx
import { Calendar, Clock, User } from "lucide-react";

export function WorkshopGrid({
  styles,
  activeStyle,
  onSelectStyle,
  workshops,
  onBookWorkshop,
}) {
  return (
    <section id="workshops" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#F43F5E]">
              Intensives &amp; Batches
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#FDF4FF] sm:text-4xl">
              Style Workshops
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dance styles">
            {styles.map((style) => {
              const active = activeStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectStyle(style)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#C026D3] text-white"
                      : "border border-[#FAE8FF]/20 bg-[#FAE8FF]/5 text-[#FAE8FF]/80 hover:border-[#C026D3]"
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {workshops.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#FAE8FF]/15 bg-[#FAE8FF]/[0.06] p-6 transition hover:border-[#C026D3]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#C026D3]/20 px-3 py-1 text-[11px] font-semibold text-[#FAE8FF]">
                    {item.style}
                  </span>
                  <span className="text-xs font-medium text-[#F43F5E]">
                    {item.spotsLeft}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-bold text-[#FDF4FF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#FAE8FF]/70">{item.level}</p>

                <div className="mt-5 space-y-2 text-xs text-[#FAE8FF]/85">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-[#C026D3]" />
                    <span>{item.schedule}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-[#C026D3]" />
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-3.5 w-3.5 text-[#C026D3]" />
                    <span>Coach: {item.instructor}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#FAE8FF]/10 pt-4">
                <span className="font-display text-lg font-bold text-[#FDF4FF]">
                  {item.price}
                </span>
                <button
                  type="button"
                  onClick={() => onBookWorkshop(`${item.title} (${item.price})`)}
                  className="rounded-full bg-[#FDF4FF] px-4 py-2 text-xs font-bold text-[#140B1E] transition hover:bg-[#F43F5E] hover:text-white"
                >
                  Save Spot
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}