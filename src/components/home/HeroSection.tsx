import { Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative -mt-20 min-h-[100svh] scroll-mt-16 overflow-hidden bg-bg-primary pt-20 text-text-primary sm:min-h-[740px] lg:min-h-[800px]"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-110"
      >
        <source
          src="/images/hero/AaLCszzyFrjNDfCTME2L9w-AaLCszzyYA8aXNNCobS1-w.mp4"
          type="video/mp4"
        />
      </video>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F3EADB]/55 via-[#F3EADB]/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-primary to-transparent"
      />

      <div className="container-shell relative z-10 flex min-h-[calc(100svh-4rem)] items-center py-14 sm:min-h-[660px] sm:py-16 lg:min-h-[720px] lg:py-20">
        <div className="mt-8 max-w-2xl sm:mt-12">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            Your Device,
            <br />
            <span className="text-[#2D493B]">Our Expertise.</span>
          </h1>

          <div className="mt-8 hidden flex-wrap items-center gap-3.5 md:flex">
            <ButtonLink href="/book-repair" variant="primary" size="lg">
              Book a Repair
            </ButtonLink>
            <a
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5E00] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-lg shadow-[#FF5E00]/45 transition-opacity hover:opacity-95"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS_INFO.phones.primary}
            </a>
          </div>

          <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card/80 px-4 py-2.5 text-sm text-text-secondary backdrop-blur-md">
            <span>{BUSINESS_INFO.hours.weekdays}</span>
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
            Book a Repair
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
