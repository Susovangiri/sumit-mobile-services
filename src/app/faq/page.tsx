import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { FaqSection } from "@/components/home/FaqSection";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Frequently asked questions about mobile and laptop repairs at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
};

export default function FaqPage() {
  return (
    <div className="bg-bg-primary">
      <FaqSection />
      <div className="container-shell pb-16 text-center">
        <p className="text-sm text-text-secondary">
          Still have a question about your device?
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/book-repair" variant="primary" size="md">
            Book a Repair
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline" size="md">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
