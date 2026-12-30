import type { Metadata } from "next";
import Image from "next/image";
import {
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
import { SmoothAnchorLink } from "@/components/ui/SmoothAnchorLink";
import InfiniteSpiral from "@/components/ui/InfiniteSpiral";

const GALLERY_IMAGES = [
  { src: "/images/gallery/1.jpg", alt: "Sumit Mobile Services repair bench 1" },
  { src: "/images/gallery/2.jpg", alt: "Sumit Mobile Services repair bench 2" },
  { src: "/images/gallery/3.jpg", alt: "Sumit Mobile Services repair bench 3" },
  { src: "/images/gallery/4.jpg", alt: "Sumit Mobile Services workshop" },
  { src: "/images/gallery/5.webp", alt: "Sumit Mobile Services diagnostics" },
  {
    src: "/images/gallery/914466959_1157051533498124_5631553533731761222_n.jpg",
    alt: "Sumit Mobile Services Shyambazar technician",
  },
];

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
              <SmoothAnchorLink
                targetId="our-pillars"
                className="inline-flex items-center justify-center rounded-xl border border-[rgba(45,73,59,0.25)] bg-bg-card/85 px-6 py-3.5 text-base font-medium text-text-primary transition-colors hover:border-[#2D493B] hover:bg-bg-card"
              >
                Our Mission
              </SmoothAnchorLink>
              <SmoothAnchorLink
                targetId="our-gallery"
                className="inline-flex items-center justify-center rounded-xl bg-[#FF5E00] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-lg shadow-[#FF5E00]/45 transition-opacity hover:opacity-95"
              >
                Our Gallery
              </SmoothAnchorLink>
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

        {/* Our Photo Gallery */}
        <div id="our-gallery" className="mt-20 scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              Our Photo Gallery
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              A look inside our Shyambazar repair bench and diagnostics lab.
            </p>
          </div>
          <div className="relative mt-8 h-[520px] w-full overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#2D493B]/10 sm:h-[600px]">
            <InfiniteSpiral
              items={GALLERY_IMAGES}
              animationMode="all"
              speed={0.55}
              radius={220}
              cardWidth={200}
              cardHeight={200}
              verticalSpacing={85}
              perspective={1000}
              cardRadius={10}
              centerScale={1.2}
              edgeBlur={6}
              cardsPerTurn={6}
              pauseOnHover
            />
          </div>
        </div>

        <div
          id="our-pillars"
          className="mt-20 grid scroll-mt-24 items-stretch gap-10 lg:grid-cols-12"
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
            <div className="mt-6 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.2)] shadow-md">
              <Image
                src="/images/gallery/4.jpg"
                alt="Sumit Mobile Services workshop in Shyambazar"
                width={520}
                height={320}
                unoptimized
                className="h-56 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-64"
              />
            </div>
          </div>

          <div className="grid h-full gap-5 sm:grid-cols-2 lg:col-span-7">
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
