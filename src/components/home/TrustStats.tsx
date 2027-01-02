"use client";

import { MapPin, MessageSquare, Smartphone, Star } from "lucide-react";
import StarBorder from "@/components/ui/StarBorder";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT } from "@/data/translations";

const STATS = [
  {
    icon: Star,
    value: "4.6 Google Rating",
    label: "Verify before publishing",
  },
  {
    icon: MessageSquare,
    value: "1,000+ Reviews",
    label: "Verify before publishing",
  },
  {
    icon: MapPin,
    value: "Shyambazar, Kolkata",
    label: "Near Metro Gate No. 2",
  },
  {
    icon: Smartphone,
    value: "Mobile & Laptop Repair",
    label: "Hardware & chip-level",
  },
];

export function TrustStats() {
  const { isBn } = useLanguage();
  return (
    <section className="relative z-20 bg-bg-primary py-8 md:-mt-[104px] md:bg-transparent md:pt-0 md:pb-8">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item, idx) => {
            const Icon = item.icon;
            const tr = UI_TEXT.trustStats[idx];
            return (
              <StarBorder
                key={item.value}
                as="div"
                theme="dark"
                color="#ffffff"
                trailColor="#ffffff"
                backgroundColor="rgba(45, 73, 59, 0.88)"
                borderColor="rgba(243, 234, 219, 0.25)"
                radius={16}
                thickness={2}
                glow={0.9}
                duration={14}
                className="w-full !justify-start !p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EADB]/15 text-[#F3EADB]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-heading text-sm font-bold text-[#F3EADB] sm:text-base">
                    {isBn && tr ? tr.bnValue : item.value}
                  </p>
                  <p className="text-xs text-[#F3EADB]/80">
                    {isBn && tr ? tr.bnLabel : item.label}
                  </p>
                </div>
              </StarBorder>
            );
          })}
        </div>
      </div>
    </section>
  );
}
