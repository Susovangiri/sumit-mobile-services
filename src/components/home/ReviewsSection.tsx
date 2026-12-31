"use client";

import { Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ReviewsSection() {
  const { isBn } = useLanguage();
  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="glass-card mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-primary/15 text-neon-highlight">
              <Star className="h-6 w-6 fill-accent-primary text-accent-primary" />
            </div>
            <h2 className="mt-4 text-3xl font-bold text-text-primary sm:text-4xl">
              {isBn ? "গ্রাহকদের রিভিউ" : "Customer Reviews"}
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              {isBn
                ? `${BUSINESS_INFO.name}-এ কোনো প্রশ্ন বা মতামত জানাতে আমাদের রিভিউ পেজ দেখুন অথবা সরাসরি মেসেজ করুন।`
                : `Have a question or want to share feedback with ${BUSINESS_INFO.name}? Visit our Reviews page or message us directly.`}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/reviews" variant="outline" size="lg">
                {isBn ? "রিভিউ পেজ" : "Reviews Page"}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
