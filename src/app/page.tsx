import { HeroSection } from "@/components/home/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SupportedBrands } from "@/components/home/SupportedBrands";
import { RepairProcess } from "@/components/home/RepairProcess";
import { Showcase3DSection } from "@/components/home/Showcase3DSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { LocationSection } from "@/components/home/LocationSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SupportedBrands />
      <ServicesSection />
      <WhyChooseUs />
      <RepairProcess />
      <Showcase3DSection />
      <ReviewsSection />
      <FaqSection />
      <LocationSection />
      <FinalCtaSection />
    </>
  );
}
