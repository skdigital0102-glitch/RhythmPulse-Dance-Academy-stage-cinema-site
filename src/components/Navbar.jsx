// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { ChevronDown, Mail, Phone, Sparkles } from "lucide-react";
import { MEGA_MENU_COURSES, MEGA_MENU_STYLES } from "../data/academyData";

export function Navbar({ onQuickBook, onPickStyle }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleStyleJump = (styleName) => {
    onPickStyle(styleName);
    setMegaOpen(false);
    document.getElementById("workshops")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      onMouseLeave={() => setMegaOpen(false)}
      className="sticky top-0 z-50 bg-[#07060A]/95 backdrop-blur-md"
    >
      {/* Top Cinema Utility Bar */}
      <div className="border-b border-white/10 bg-black text-[11px] text-white/75">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:admissions@rhythmpulse.in"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail className="h-3 w-3 text-[#E11D48]" />
              admissions@rhythmpulse.in
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3 w-3 text-[#C026D3]" />
              +91 98490 44210
            </span>
          </div>
          <div className="hidden items-center gap-5 sm:flex">
            <a href="#impact" className="hover:text-white">Legacy</a>
            <a href="#fees" className="hover:text-white">Memberships</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <button
              type="button"
              onClick={() => onQuickBook("Student Trial Pass")}
              className="font-semibold text-[#F59E0B] hover:underline"
            >
              Register Trial
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#E11D48] to-[#C026D3] text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="leading-none">
              <span className="font-display block text-sm font-extrabold tracking-wider text-white uppercase">
                RHYTHMPULSE
              </span>
              <span className="mt-1 block text-[10px] tracking-[0.22em] text-white/60 uppercase">
                Performing Arts · Secunderabad
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-semibold tracking-wider text-white/85 uppercase lg:flex">
            <a href="#impact" className="hover:text-[#F59E0B]">Academy</a>
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              className="inline-flex items-center gap-1 py-1 text-white hover:text-[#F59E0B]"
            >
              Dance Classes
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180 text-[#F59E0B]" : ""}`} />
            </button>
            <a href="#workshops" className="hover:text-[#F59E0B]">Workshops &amp; Events</a>
            <a href="#fees" className="hover:text-[#F59E0B]">Fee Tiers</a>
            <a href="#studio" className="hover:text-[#F59E0B]">Studio</a>
          </nav>

          <button
            type="button"
            onClick={() => onQuickBook("MG Road Studio Audition / Trial")}
            className="rounded-md bg-[#E11D48] px-4 py-2 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#C026D3]"
          >
            Book Trial
          </button>
        </div>
      </div>

      {/* Hover Mega-Menu (Matches video 0:09 layout) */}
      {megaOpen && (
        <div className="border-b border-white/15 bg-[#0D0B12]/98 shadow-2xl">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-7 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-xs font-bold tracking-widest text-white uppercase">
                Dance Style
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {MEGA_MENU_STYLES.map((st) => (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => handleStyleJump(st.filter)}
                    className="group rounded-xl border border-white/10 bg-gradient-to-br from-[#C026D3]/20 via-[#110D18] to-[#E11D48]/15 p-3.5 text-left transition hover:border-[#F59E0B]"
                  >
                    <p className="font-display text-xs font-bold text-white group-hover:text-[#F59E0B]">
                      {st.name}
                    </p>
                    <p className="mt-1 text-[11px] text-white/65">{st.tag}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-display text-xs font-bold tracking-widest text-white uppercase">
                Dance Course
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {MEGA_MENU_COURSES.map((course) => (
                  <button
                    key={course.name}
                    type="button"
                    onClick={() => {
                      setMegaOpen(false);
                      onQuickBook(`Course Inquiry: ${course.name}`);
                    }}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-[#C026D3] hover:bg-white/[0.07]"
                  >
                    <p className="text-xs font-bold text-white">{course.name}</p>
                    <p className="mt-1 text-[11px] text-white/60">{course.meta}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Thin Stage Progress Rail */}
      <div className="h-[2px] w-full bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-[#E11D48] via-[#C026D3] to-[#F59E0B] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}