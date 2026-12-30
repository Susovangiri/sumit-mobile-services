import { HeroSection } from "@/components/home/HeroSection";
import { MobileBottomBar } from "@/components/layout/MobileBottomBar";
import { TrustStats } from "@/components/home/TrustStats";
import { ServicesSection } from "@/components/home/ServicesSection";
import { SupportedBrands } from "@/components/home/SupportedBrands";
import { RepairProcess } from "@/components/home/RepairProcess";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MobileBottomBar />
      <TrustStats />
      <SupportedBrands />
      <RepairProcess />
      <ServicesSection />
      <ReviewsSection />
      <FaqSection />
      <LocationSection />
      <FinalCtaSection />
    </>
  );
}
