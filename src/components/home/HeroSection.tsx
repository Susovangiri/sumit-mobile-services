import {
  ArrowRight,
  MapPin,
  MessageSquare,
  Phone,
  Smartphone,
  Star,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import StarBorder from "@/components/ui/StarBorder";

const HERO_STATS = [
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

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[600px] scroll-mt-16 overflow-hidden bg-bg-primary text-text-primary sm:min-h-[660px] lg:min-h-[720px]"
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FAF3E8]/55 via-[#FAF3E8]/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-primary to-transparent"
      />

      <div className="container-shell relative z-10 flex min-h-[600px] flex-col justify-between py-14 sm:min-h-[660px] sm:py-16 lg:min-h-[720px] lg:py-20">
        <div className="mt-8 max-w-2xl sm:mt-12">
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
            Expert Mobile &amp; Laptop Repair,{" "}
            <span className="text-[#126B55]">Done Right.</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <ButtonLink href="/book-repair" variant="primary" size="lg">
              Book a Repair
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-8 inline-flex flex-wrap items-center gap-4 rounded-2xl border border-[rgba(15,61,46,0.18)] bg-bg-card/80 px-4 py-3 text-sm text-text-secondary backdrop-blur-md">
            <a
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              className="inline-flex items-center gap-2 font-semibold text-text-primary transition-colors hover:text-neon-highlight"
            >
              <Phone className="h-4 w-4 text-accent-primary" />
              {BUSINESS_INFO.phones.primary}
            </a>
            <span className="text-[rgba(15,61,46,0.25)]">|</span>
            <span>{BUSINESS_INFO.hours.weekdays}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((item) => {
            const Icon = item.icon;
            return (
              <StarBorder
                key={item.value}
                as="div"
                theme="dark"
                color="#ffffff"
                trailColor="#ffffff"
                backgroundColor="rgba(15, 61, 46, 0.85)"
                borderColor="rgba(255, 255, 255, 0.16)"
                radius={16}
                thickness={2}
                glow={0.9}
                duration={4}
                className="w-full !justify-start !p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EADB]/15 text-[#F3EADB]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <p className="font-heading text-sm font-bold text-[#F3EADB] sm:text-base">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#F3EADB]/80">{item.label}</p>
                </div>
              </StarBorder>
            );
          })}
        </div>
      </div>
    </section>
  );
}
