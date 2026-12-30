// src/components/AcademyFooter.jsx
import { Instagram, MapPin, Phone } from "lucide-react";

export function AcademyFooter({ selectedPlan, onClearPlan, whatsappNumber }) {
  const cleanNumber = (whatsappNumber || "919849000000").replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hi RhythmPulse Dance Academy (Secunderabad), I'd like to book: ${selectedPlan || "Trial Class"}`
  );
  const waHref = `https://wa.me/${cleanNumber}?text=${message}`;

  return (
    <footer
      id="studio"
      className="border-t border-[#FAE8FF]/15 bg-[#0d0714] py-12 text-sm text-[#FAE8FF]/80"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-base font-bold text-[#FDF4FF]">
            RhythmPulse Dance Academy
          </p>
          <p className="mt-2 flex items-start gap-2 text-xs">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" />
            <span>2nd Floor, MG Road, Near Paradise Circle, Secunderabad 500003</span>
          </p>
          <p className="mt-2 flex items-center gap-2 text-xs">
            <Phone className="h-3.5 w-3.5 text-[#C026D3]" />
            <span>Mon–Sun · 6:00 AM – 9:30 PM</span>
          </p>
        </div>

        <div className="rounded-2xl border border-[#FAE8FF]/15 bg-[#FAE8FF]/[0.04] p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C026D3]">
            Selected Booking
          </p>
          <p className="mt-1 font-medium text-[#FDF4FF]">
            {selectedPlan || "General Studio Trial"}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#F43F5E] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#C026D3]"
            >
              Confirm on WhatsApp
            </a>
            {selectedPlan && (
              <button
                type="button"
                onClick={onClearPlan}
                className="text-xs text-[#FAE8FF]/60 underline hover:text-[#FDF4FF]"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between md:items-end">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs text-[#FAE8FF] hover:text-[#F43F5E]"
          >
            <Instagram className="h-4 w-4 text-[#C026D3]" />
            @rhythmpulse.secunderabad
          </a>
          <p className="mt-6 text-xs text-[#FAE8FF]/50">
            © {new Date().getFullYear()} RhythmPulse Dance Academy
          </p>
        </div>
      </div>
    </footer>
  );
}