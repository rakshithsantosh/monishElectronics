import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CostSection } from "@/components/CostSection";
import { HowItWorks } from "@/components/HowItWorks";
import { WhatWeFix } from "@/components/WhatWeFix";
import { RepairOrReplace } from "@/components/RepairOrReplace";
import { ProofSection } from "@/components/ProofSection";
import { AreasAndShop } from "@/components/AreasAndShop";
import { FaqSection } from "@/components/FaqSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { StickyWhatsAppBar } from "@/components/StickyWhatsAppBar";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CostSection />
        <HowItWorks />
        <WhatWeFix />
        <RepairOrReplace />
        <ProofSection />
        <AreasAndShop />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
      <StickyWhatsAppBar />
    </div>
  );
}
