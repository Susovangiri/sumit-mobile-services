"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Droplets,
  HelpCircle,
  MapPin,
  MessageSquare,
  Plus,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { FAQS } from "@/data/faqs";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { FAQS_BN, UI_TEXT, t } from "@/data/translations";

const FAQ_ICONS: Record<string, typeof MapPin> = {
  location: MapPin,
  hours: Clock,
  booking: CalendarCheck,
  diagnostics: HelpCircle,
  "water-damage": Droplets,
  "data-safety": ShieldCheck,
};

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const { lang, isBn } = useLanguage();

  return (
    <section className="scroll-mt-20 bg-gradient-to-br from-[#F3EADB] via-[#FAF6EE] to-[#E6F4EC] pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="container-shell">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B6B48] px-4 py-1.5 text-xs font-semibold text-white shadow-sm">
                <MessageSquare className="h-3.5 w-3.5" />
                {isBn ? "প্রশ্নোত্তর" : "FAQ"}
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0B2219] sm:text-4xl">
                {isBn ? (
                  <>
                    আমরা কীভাবে আপনাকে{" "}
                    <span className="text-[#0F7A52]">সাহায্য করতে পারি</span>
                  </>
                ) : (
                  <>
                    Let&apos;s Explore Ways We Can{" "}
                    <span className="text-[#0F7A52]">Assist You</span>
                  </>
                )}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#4B6358] sm:text-base">
                {isBn
                  ? "আমাদের সার্ভিস সম্পর্কে সাধারণ প্রশ্নগুলোর স্পষ্ট উত্তর জানুন।"
                  : "Find answers to common questions about our services."}
              </p>
            </div>

            <div className="mt-8 rounded-3xl bg-gradient-to-br from-[#064E34] to-[#0B6B48] p-6 text-white shadow-xl shadow-[#064E34]/20 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <Wrench className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {isBn
                      ? "ডিভাইস ডায়াগনোসিস প্রয়োজন?"
                      : "Need Device Diagnostics?"}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                    {isBn
                      ? "আমাদের শ্যামবাজার বেঞ্চে অভিজ্ঞ টেকনিশিয়ান দিয়ে ডিভাইস পরীক্ষা করান।"
                      : "Get your device checked by our experts."}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/book-repair"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0B2219] shadow-sm transition-transform hover:-translate-y-0.5 sm:text-sm"
                >
                  {t(UI_TEXT.bookARepair, lang)}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column: White Pill FAQ Cards */}
          <div className="space-y-3.5 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              const Icon = FAQ_ICONS[faq.id] ?? HelpCircle;

              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-emerald-950/10 bg-white shadow-md transition-shadow hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#10B981] text-white shadow-xs">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-heading text-sm font-semibold text-[#0B2219] sm:text-base">
                        {isBn && FAQS_BN[faq.id]
                          ? FAQS_BN[faq.id].question
                          : faq.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <X className="h-5 w-5 shrink-0 text-[#0B2219]" />
                    ) : (
                      <Plus className="h-5 w-5 shrink-0 text-[#0B2219]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="border-t border-emerald-950/5 px-5 pt-3 pb-4 pl-[4.25rem] text-xs leading-relaxed text-[#4B6358] sm:text-sm">
                      {isBn && FAQS_BN[faq.id]
                        ? FAQS_BN[faq.id].answer
                        : faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
