// src/App.jsx
import { useMemo, useState } from "react";
import { DANCE_STYLES, FAQS, FEE_TIERS, WORKSHOPS } from "./data/academyData";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ImpactShowcase } from "./components/ImpactShowcase";
import { WorkshopGrid } from "./components/WorkshopGrid";
import { FeeTiersSection } from "./components/FeeTiersSection";
import { FaqSection } from "./components/FaqSection";
import { AcademyFooter } from "./components/AcademyFooter";
import { QuickInquiryButton } from "./components/QuickInquiryButton";

export default function App() {
  const [activeStyle, setActiveStyle] = useState("All");
  const [selectedPlan, setSelectedPlan] = useState("");

  const visibleWorkshops = useMemo(() => {
    if (activeStyle === "All") return WORKSHOPS;
    return WORKSHOPS.filter((item) => item.style === activeStyle);
  }, [activeStyle]);

  const handleSelectBooking = (label) => {
    setSelectedPlan(label);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#07060A] text-[#FAFAFA]">
      <Navbar onQuickBook={handleSelectBooking} onPickStyle={setActiveStyle} />
      <main>
        <HeroSection onQuickBook={handleSelectBooking} onPickStyle={setActiveStyle} />
        <ImpactShowcase />
        <WorkshopGrid
          styles={DANCE_STYLES}
          activeStyle={activeStyle}
          onSelectStyle={setActiveStyle}
          workshops={visibleWorkshops}
          onBookWorkshop={handleSelectBooking}
        />
        <FeeTiersSection tiers={FEE_TIERS} onSelectTier={handleSelectBooking} />
        <FaqSection faqs={FAQS} />
      </main>
      <AcademyFooter
        selectedPlan={selectedPlan}
        onClearPlan={() => setSelectedPlan("")}
        whatsappNumber={import.meta.env.VITE_WHATSAPP_NUMBER}
      />
      <QuickInquiryButton onOpen={handleSelectBooking} />
    </div>
  );
}