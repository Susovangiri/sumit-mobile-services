import type { Metadata } from "next";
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
      <div className="container-shell -mt-6 pb-12 text-center">
        <p className="text-sm text-text-secondary">
          Still have a question about your device?
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href="/contact" variant="primary" size="md">
            Contact Us
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
