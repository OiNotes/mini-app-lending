import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { PlatformsRow } from "@/components/sections/PlatformsRow";
import { PurchaseFormats } from "@/components/sections/PurchaseFormats";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Guarantees } from "@/components/sections/Guarantees";
import { WhyNotCheapest } from "@/components/sections/WhyNotCheapest";
import { Reviews } from "@/components/sections/Reviews";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";

export default function Home() {
  return (
    <>
      <Header />
      <ScrollProgress />
      <StickyMobileCTA />
      <main>
        <Hero />
        <PlatformsRow />
        <PurchaseFormats />
        <HowItWorks />
        <Guarantees />
        <WhyNotCheapest />
        <Reviews />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
