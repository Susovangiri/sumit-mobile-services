"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function ReviewsSection() {
  const { isBn } = useLanguage();

  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left: Portrait Image */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border-2 border-[#10B981]/30 bg-white shadow-xl">
                <Image
                  src="/images/hero/Modern Electronics Portrait in Tilted Frame.png"
                  alt="Happy customer at Sumit Mobile Private Limited"
                  fill
                  loading="lazy"
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right: Customer Reviews Card */}
            <div className="relative rounded-3xl border border-emerald-950/10 bg-white p-8 text-center shadow-xl sm:p-12 lg:col-span-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-5 left-7 font-serif text-6xl leading-none text-emerald-500/20 select-none"
              >
                &ldquo;
              </span>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-[#0B4F39]">
                <Star className="h-6 w-6 fill-[#0B4F39] text-[#0B4F39]" />
              </div>

              <h2 className="mt-4 text-3xl font-bold text-[#0B2219] sm:text-4xl">
                {isBn ? (
                  <>
                    গ্রাহকদের <span className="text-[#0F7A52]">রিভিউ</span>
                  </>
                ) : (
                  <>
                    Customer <span className="text-[#0F7A52]">Reviews</span>
                  </>
                )}
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#4B6358] sm:text-base">
                {isBn
                  ? `${BUSINESS_INFO.name}-এ কোনো প্রশ্ন বা মতামত জানাতে আমাদের রিভিউ পেজ দেখুন অথবা সরাসরি মেসেজ করুন।`
                  : `Have a question or want to share feedback with ${BUSINESS_INFO.name}? Visit our Reviews page or message us directly.`}
              </p>

              {/* 5 Golden Stars */}
              <div className="mt-5 flex items-center justify-center gap-1.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <div className="mt-6 flex justify-center">
                <Link
                  href="/reviews"
                  className="btn-3d-bevel group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#FAF3E8]"
                >
                  {isBn ? "রিভিউ পেজ" : "Reviews Page"}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
