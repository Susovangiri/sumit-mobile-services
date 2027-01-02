"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, t } from "@/data/translations";

export function HeroSection() {
  const { lang } = useLanguage();
  return (
    <section
      id="hero"
      className="relative -mt-16 min-h-[100svh] scroll-mt-16 overflow-hidden bg-bg-primary text-text-primary md:min-h-[600px] lg:min-h-[680px]"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center md:static md:block md:h-auto md:w-full"
      >
        <source
          src="/images/hero/Smartphone_commercial_animation_…_c4b4a48f-removed.mp4"
          type="video/mp4"
        />
      </video>

      <div className="container-shell relative z-10 flex min-h-[calc(100svh-4rem)] items-center py-14 sm:py-16 md:absolute md:inset-0 md:min-h-0 lg:py-20">
        <div className="mt-8 max-w-2xl rounded-2xl bg-[#F3EADB]/80 p-5 backdrop-blur-md sm:mt-12 md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            {t(UI_TEXT.heroTitle1, lang)}
            <br />
            <span className="text-[#2D493B]">{t(UI_TEXT.heroTitle2, lang)}</span>
          </h1>

          <div className="mt-8 hidden flex-wrap items-center gap-3.5 md:flex">
            <span className="conic-beam-wrap">
              <Link
                href="/book-repair"
                className="btn-3d-bevel inline-flex items-center justify-center rounded-full px-6 py-3.5 text-base font-semibold text-[#F3EADB]"
              >
                {t(UI_TEXT.bookARepair, lang)}
              </Link>
            </span>
            <span className="conic-beam-wrap">
              <a
                href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                className="btn-3d-bevel inline-flex items-center justify-center gap-2 rounded-full !bg-none !bg-[#FF5E00] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-lg shadow-[#FF5E00]/45"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS_INFO.phones.primary}
              </a>
            </span>
          </div>

          <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card/80 px-4 py-2.5 text-sm text-text-secondary backdrop-blur-md">
            <span>{t(UI_TEXT.weekdaysHours, lang)}</span>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Action Buttons */}
      <div className="absolute inset-x-0 bottom-5 z-30 mx-auto max-w-md px-4 md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a
            href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FF5E00] px-3 py-3 text-xs font-semibold text-[#FFFFFF] shadow-lg shadow-[#FF5E00]/40 transition-opacity active:opacity-95"
          >
            <Phone className="h-4 w-4 shrink-0" />
            <span>{BUSINESS_INFO.phones.primary}</span>
          </a>
          <ButtonLink
            href="/book-repair"
            variant="primary"
            size="md"
            className="w-full py-3 text-xs"
          >
            {t(UI_TEXT.bookARepair, lang)}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
