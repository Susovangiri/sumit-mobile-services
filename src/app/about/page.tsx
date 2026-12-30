import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  Clock,
  Cpu,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_INFO.name} (${BUSINESS_INFO.aka}) in Shyambazar, Kolkata — mobile, motherboard, and laptop hardware repair.`,
};

const MISSION_CARDS = [
  {
    icon: ShieldCheck,
    title: "Safety & Security",
    description:
      "Your device data stays private. We handle every hardware repair with care and never access personal content.",
  },
  {
    icon: Clock,
    title: "Respect for Your Time",
    description:
      "We diagnose your device clearly at our Shyambazar bench and keep you informed at every step.",
  },
  {
    icon: Cpu,
    title: "Technical Excellence",
    description:
      "From screen and battery replacements to chip-level motherboard diagnostics, we focus on precision.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "Serving Shyambazar and Kolkata with honest, straightforward mobile and laptop repair support.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-bg-primary pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-shell">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-widest text-[#2D493B] uppercase">
              ABOUT {BUSINESS_INFO.name}
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
              Shyambazar&apos;s Trusted Mobile &amp; Laptop{" "}
              <span className="text-[#2D493B]">Repair</span> Service
            </h1>

            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {BUSINESS_INFO.name} ({BUSINESS_INFO.aka}) provides practical,
              component-level repair solutions for smartphones and laptops in
              Shyambazar, Kolkata. From cracked screens and battery replacements
              to water damage and chip-level motherboard diagnostics, we inspect
              every device carefully before recommending a repair.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/book-repair" variant="primary" size="lg">
                Book a Repair
              </ButtonLink>
              <ButtonLink href="#our-pillars" variant="outline" size="lg">
                Our Mission
                <ArrowDown className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative h-[460px] w-full overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.2)] shadow-lg sm:h-[600px]">
              <Image
                src="/images/gallery/914466959_1157051533498124_5631553533731761222_n.jpg"
                alt="Sumit Mobile Services repair bench in Shyambazar, Kolkata"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={95}
                className="object-cover"
              />
            </div>

            <div className="absolute top-5 left-3 inline-flex items-center gap-2 rounded-2xl border border-[rgba(45,73,59,0.18)] bg-[#F3EADB]/95 px-4 py-2.5 text-xs font-semibold text-text-primary shadow-md backdrop-blur-md sm:-left-4">
              <Wrench className="h-4 w-4 text-[#2D493B]" />
              <span>Professional Technician</span>
            </div>
          </div>
        </div>

        <div
          id="our-pillars"
          className="mt-20 grid scroll-mt-24 items-start gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Why Customers Choose{" "}
              <span className="text-[#2D493B]">{BUSINESS_INFO.name}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              We hold ourselves to a higher standard because your device is more
              than a gadget — it&apos;s your connection to work, family, and
              life.
            </p>
            <div className="mt-7">
              <ButtonLink href="/book-repair" variant="primary" size="lg">
                Book a Repair
              </ButtonLink>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {MISSION_CARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary/15 text-[#2D493B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-card mt-12 grid items-center gap-8 rounded-3xl p-8 lg:grid-cols-2">
          <div className="space-y-4 text-sm text-text-secondary">
            <h2 className="font-heading text-2xl font-bold text-text-primary">
              Visit Our Shyambazar Service Center
            </h2>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2D493B]" />
              <span>{BUSINESS_INFO.address.full}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2D493B]" />
              <div>
                <p>{BUSINESS_INFO.hours.weekdays}</p>
                <p>{BUSINESS_INFO.hours.sunday}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:justify-end">
            <ButtonLink href="/book-repair" variant="primary" size="lg">
              Book a Repair
            </ButtonLink>
            <ButtonLink
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              external
              variant="outline"
              size="lg"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS_INFO.phones.primary}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
