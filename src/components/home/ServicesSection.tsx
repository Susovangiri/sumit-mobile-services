"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Wrench } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, SERVICES_BN, t } from "@/data/translations";

export function ServicesSection() {
  const { lang, isBn } = useLanguage();
  const router = useRouter();
  const [page, setPage] = useState(0);

  useEffect(() => {
    SERVICES.forEach((s) => {
      router.prefetch(`/services/${s.slug}`);
    });
  }, [router]);
  const perPage = 4;
  const totalPages = Math.ceil(SERVICES.length / perPage);
  const visibleServices = SERVICES.slice(
    page * perPage,
    page * perPage + perPage
  );

  return (
    <section className="bg-bg-primary pb-16 sm:pb-20">
      {/* Dark Emerald Top Header Banner */}
      <div className="bg-gradient-to-br from-[#063A2A] via-[#084432] to-[#0B4F39] pt-14 pb-28 text-white">
        <div className="container-shell">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
              <Wrench className="h-7 w-7" />
            </div>
            <div className="hidden h-12 w-px bg-white/25 sm:block" />
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {isBn ? (
                  <>
                    আমাদের <span className="text-[#22C55E]">সার্ভিসসমূহ</span>
                  </>
                ) : (
                  <>
                    Our <span className="text-[#22C55E]">Services</span>
                  </>
                )}
              </h2>
              <p className="mt-1.5 text-sm text-white/80 sm:text-base">
                {isBn
                  ? "নির্ভরযোগ্য রিপেয়ার। আপনার ডিভাইসের দীর্ঘায়ু।"
                  : "Reliable Repair. Longer Life for Your Device."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping 4-Card Grid */}
      <div className="container-shell -mt-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleServices.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-emerald-950/10 bg-white shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                <div>
                  {/* Top Image + Curved Green/White Wave */}
                  <Link
                    href={`/services/${service.slug}`}
                    prefetch={true}
                    className="relative block h-44 w-full overflow-hidden sm:h-48"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      loading="lazy"
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    {/* Green & White Curved Divider */}
                    <svg
                      viewBox="0 0 400 60"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-10 w-full"
                    >
                      <path
                        d="M0,45 Q200,-5 400,45 L400,60 L0,60 Z"
                        fill="#10B981"
                      />
                      <path
                        d="M0,55 Q200,8 400,55 L400,60 L0,60 Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  </Link>

                  {/* Overlapping Circular Icon Badge */}
                  <div className="relative z-10 -mt-7 flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#10B981]/25 bg-white text-[#0B4F39] shadow-md">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Centered Title & Summary */}
                  <div className="px-5 pt-3 pb-2 text-center">
                    <h3 className="font-heading text-lg font-bold text-[#0B2219]">
                      {isBn && SERVICES_BN[service.slug]
                        ? SERVICES_BN[service.slug].title
                        : service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B6358] sm:text-sm">
                      {isBn && SERVICES_BN[service.slug]
                        ? SERVICES_BN[service.slug].summary
                        : service.summary}
                    </p>
                  </div>
                </div>

                {/* Centered Pill CTA */}
                <div className="px-5 pt-3 pb-6 text-center">
                  <Link
                    href={`/services/${service.slug}`}
                    prefetch={true}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0B4F39] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#063A2A]"
                  >
                    {t(UI_TEXT.learnMore, lang)}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Pagination Controls */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="rounded-full border border-[rgba(45,73,59,0.25)] px-4 py-2 text-xs font-semibold text-text-primary transition-opacity hover:bg-[#2D493B]/10 disabled:opacity-40"
          >
            {isBn ? "আগের" : "Previous"}
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i)}
              className={
                page === i
                  ? "h-8 w-8 rounded-full bg-[#2D493B] text-xs font-bold text-[#F3EADB]"
                  : "h-8 w-8 rounded-full border border-[rgba(45,73,59,0.25)] text-xs font-semibold text-text-primary hover:bg-[#2D493B]/10"
              }
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="rounded-full border border-[rgba(45,73,59,0.25)] px-4 py-2 text-xs font-semibold text-text-primary transition-opacity hover:bg-[#2D493B]/10 disabled:opacity-40"
          >
            {isBn ? "পরের" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}
