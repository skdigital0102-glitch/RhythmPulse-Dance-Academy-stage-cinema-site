// src/components/QuickInquiryButton.jsx
import { MessageSquareText } from "lucide-react";

export function QuickInquiryButton({ onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen("Quick Inquiry — Secunderabad Studio")}
      className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-md bg-[#F59E0B] px-4 py-3 text-xs font-extrabold tracking-wide text-black shadow-[0_12px_30px_rgba(245,158,11,0.4)] transition hover:-translate-y-0.5 hover:bg-white"
    >
      <MessageSquareText className="h-4 w-4" />
      Quick Inquiry
    </button>
  );
}