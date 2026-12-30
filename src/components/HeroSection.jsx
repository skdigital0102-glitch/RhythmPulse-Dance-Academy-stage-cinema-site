// src/components/HeroSection.jsx
import { useEffect, useState } from "react";
import { ArrowDown, Play, Sparkles } from "lucide-react";
import { MANIFESTO_LINES } from "../data/academyData";

const HERO_STYLES = ["Hip-Hop", "Contemporary", "Sangeet & Folk", "Heels & Commercial"];

export function HeroSection({ onQuickBook, onPickStyle }) {
  const fullText = MANIFESTO_LINES[0];
  const [typed, setTyped] = useState("");
  const [stageOpen, setStageOpen] = useState(false);

  useEffect(() => {
    let idx = 0;
    const typer = setInterval(() => {
      idx += 1;
      setTyped(fullText.slice(0, idx));
      if (idx >= fullText.length) {
        clearInterval(typer);
        setTimeout(() => setStageOpen(true), 650);
      }
    }, 38);

    return () => clearInterval(typer);
  }, [fullText]);

  return (
    <section className="stage-dot-grid relative flex min-h-[86vh] flex-col justify-between overflow-hidden border-b border-white/10">
      {/* 4-Column Vertical Shutter Stage Backdrop (Reveals after typewriter) */}
      <div
        className={`pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 px-2 transition-opacity duration-700 sm:gap-3 sm:px-6 ${
          stageOpen ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden="true"
      >
        {[0, 1, 2, 3].map((col) => (
          <div
            key={col}
            style={{ animationDelay: `${col * 110}ms` }}
            className={`${
              stageOpen ? "shutter-slice" : ""
            } relative h-full overflow-hidden border-x border-white/10 bg-gradient-to-b from-[#C026D3]/25 via-[#160B24] to-[#E11D48]/25`}
          >
            <div
              className="absolute inset-0 opacity-45"
              style={{
                background:
                  col % 2 === 0
                    ? "radial-gradient(circle at 50% 35%, rgba(225,29,72,0.55), transparent 65%)"
                    : "radial-gradient(circle at 50% 60%, rgba(192,38,211,0.55), transparent 65%)",
              }}
            />
          </div>
        ))}
      </div>

      {/* Center Stage Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        {!stageOpen ? (
          <div className="max-w-4xl">
            <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-5xl">
              {typed}
              <span className="caret-blink ml-1 inline-block h-7 w-[3px] bg-[#F59E0B] align-middle sm:h-11" />
            </p>
            <button
              type="button"
              onClick={() => setStageOpen(true)}
              className="mt-8 inline-flex items-center gap-1.5 text-xs tracking-widest text-white/55 uppercase hover:text-white"
            >
              <Play className="h-3 w-3 text-[#E11D48]" />
              Enter Studio Stage
            </button>
          </div>
        ) : (
          <div className="w-full max-w-4xl">
            <p className="text-xs font-bold tracking-[0.28em] text-[#F59E0B] uppercase">
              MG Road · Paradise Circle · Secunderabad
            </p>

            <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-white uppercase sm:text-7xl">
              YOU CAN{" "}
              <span className="bg-gradient-to-r from-[#E11D48] via-[#C026D3] to-[#F59E0B] bg-clip-text text-transparent">
                DANCE
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              New Batches Open · Sprung Maple Floors · Live Stage &amp; Sangeet
              Choreography
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onQuickBook("New Batch Registration — Secunderabad")}
                className="rounded-md bg-[#E11D48] px-7 py-3.5 text-xs font-extrabold tracking-widest text-white uppercase shadow-[0_0_35px_rgba(225,29,72,0.5)] transition hover:bg-[#C026D3]"
              >
                Register Now · New Batches
              </button>
              <a
                href="#workshops"
                className="rounded-md border border-white/25 bg-black/50 px-7 py-3.5 text-xs font-bold tracking-widest text-white uppercase backdrop-blur hover:border-[#F59E0B]"
              >
                Explore Batches
              </a>
            </div>

            {/* Bottom Style Strip (Matches video 0:06 Ballet | Jazz | Contemporary...) */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs font-semibold tracking-wider text-white/85 sm:text-sm">
              {HERO_STYLES.map((st, idx) => (
                <div key={st} className="flex items-center gap-6">
                  <button
                    type="button"
                    onClick={() => {
                      onPickStyle(st);
                      document.getElementById("workshops")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="transition hover:text-[#F59E0B]"
                  >
                    {st}
                  </button>
                  {idx < HERO_STYLES.length - 1 && (
                    <span className="h-3.5 w-[1px] bg-white/25" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scroll Cue */}
      <a
        href="#impact"
        className="scroll-nudge relative z-10 mx-auto mb-5 flex flex-col items-center gap-1 text-[10px] font-bold tracking-[0.3em] text-white/70 uppercase hover:text-white"
      >
        <ArrowDown className="h-4 w-4 text-[#F59E0B]" />
        <span>Scroll</span>
      </a>
    </section>
  );
}