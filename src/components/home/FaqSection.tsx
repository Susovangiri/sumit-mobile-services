"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";
import { FAQS } from "@/data/faqs";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { FAQS_BN } from "@/data/translations";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const { isBn } = useLanguage();

  return (
    <section className="scroll-mt-20 bg-bg-primary pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="flex flex-col justify-between lg:col-span-4">
            <div>
              <span className="text-xs font-semibold tracking-widest text-text-secondary uppercase">
                {isBn ? "প্রশ্নোত্তর" : "FAQ"}
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {isBn
                  ? "আমরা কীভাবে আপনাকে সাহায্য করতে পারি"
                  : "Let's Explore Ways We Can Assist You"}
              </h2>
            </div>

            <div className="mt-10 rounded-2xl bg-[#2D493B] p-6 text-[#F3EADB] shadow-lg shadow-[#2D493B]/20">
              <h3 className="font-heading text-lg font-bold text-[#F3EADB]">
                {isBn ? "ডিভাইস ডায়াগনোসিস প্রয়োজন?" : "Need Device Diagnostics?"}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EADB]/80">
                {isBn
                  ? "সঠিক পরীক্ষার জন্য আপনার মোবাইল বা ল্যাপটপের সমস্যা আমাদের শ্যামবাজার বেঞ্চে জানান।"
                  : "Share your mobile or laptop issue with our Shyambazar bench for a clear inspection."}
              </p>
              <Link
                href="/book-repair"
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[#F3EADB]/45 px-4 py-2 text-xs font-semibold text-[#F3EADB] transition-colors hover:bg-[#F3EADB] hover:text-[#2D493B]"
              >
                Book a Repair
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[rgba(45,73,59,0.16)] border-b border-[rgba(45,73,59,0.16)]">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left font-heading text-base font-semibold text-text-primary transition-colors hover:text-[#2D493B] sm:text-lg"
                    >
                      <span>
                        {isBn && FAQS_BN[faq.id]
                          ? FAQS_BN[faq.id].question
                          : faq.question}
                      </span>
                      {isOpen ? (
                        <X className="h-5 w-5 shrink-0 text-text-secondary" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0 text-text-secondary" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 pr-8 text-sm leading-relaxed text-text-secondary">
                        {isBn && FAQS_BN[faq.id]
                          ? FAQS_BN[faq.id].answer
                          : faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
