import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Repair Services",
  description: `Mobile screen replacement, green/white line display repair, battery, charging port, water damage, motherboard chip-level & laptop hardware repair at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
};

export default function ServicesPage() {
  const featuredWide = SERVICES[0]; // Mobile Screen & Glass Replacement
  const featuredTall = SERVICES[6]; // Motherboard & Chip-Level Repair
  const bentoLeft = SERVICES[2]; // Battery Replacement
  const bentoGreen = SERVICES[7]; // Laptop Hardware Repair
  const remaining = [SERVICES[1], SERVICES[3], SERVICES[4], SERVICES[5]];

  return (
    <section className="scroll-mt-20 bg-bg-primary pt-6 pb-16 sm:pt-8 sm:pb-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
            Our Repair Services
          </h1>
          <p className="mt-3 text-base text-text-secondary sm:text-lg">
            Complete smartphone, motherboard, and laptop hardware repair
            solutions in Shyambazar, Kolkata.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Top-Left Wide Card */}
          <article className="group grid items-center gap-6 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-gradient-to-br from-[#EAEED8] to-[#DCE4C6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl sm:grid-cols-2 lg:col-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {featuredWide.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {featuredWide.summary}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-5 py-2.5 text-xs font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
                >
                  Book Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/services/${featuredWide.slug}`}
                  className="inline-flex items-center rounded-full bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0B2219] shadow-xs transition-colors hover:bg-[#F3EADB]"
                >
                  Learn more
                </Link>
              </div>
            </div>
            <Link
              href={`/services/${featuredWide.slug}`}
              className="relative block h-56 w-full overflow-hidden rounded-2xl sm:h-64"
            >
              <Image
                src={featuredWide.image}
                alt={featuredWide.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Tall Right Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl lg:row-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {featuredTall.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {featuredTall.summary}
              </p>
              <Link
                href={`/services/${featuredTall.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D493B] hover:underline"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Link
              href={`/services/${featuredTall.slug}`}
              className="relative mt-6 block h-64 w-full overflow-hidden rounded-2xl lg:h-80"
            >
              <Image
                src={featuredTall.image}
                alt={featuredTall.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Left White Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219]">
                {bentoLeft.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B6358]">
                {bentoLeft.summary}
              </p>
            </div>
            <Link
              href={`/services/${bentoLeft.slug}`}
              className="relative mt-5 block h-44 w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={bentoLeft.image}
                alt={bentoLeft.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Middle Green Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-[#2D493B] p-7 text-[#F3EADB] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#F3EADB]">
                {bentoGreen.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EADB]/80">
                {bentoGreen.summary}
              </p>
            </div>
            <Link
              href={`/services/${bentoGreen.slug}`}
              className="relative mt-5 block h-44 w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={bentoGreen.image}
                alt={bentoGreen.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>
        </div>

        {/* Second Bento Grid for Remaining 4 Services */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* Wide Card */}
          <article className="group grid items-center gap-6 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-gradient-to-br from-[#EAEED8] to-[#DCE4C6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl sm:grid-cols-2 lg:col-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {remaining[0].title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {remaining[0].summary}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-5 py-2.5 text-xs font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
                >
                  Book Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/services/${remaining[0].slug}`}
                  className="inline-flex items-center rounded-full bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0B2219] shadow-xs transition-colors hover:bg-[#F3EADB]"
                >
                  Learn more
                </Link>
              </div>
            </div>
            <Link
              href={`/services/${remaining[0].slug}`}
              className="relative block h-56 w-full overflow-hidden rounded-2xl sm:h-64"
            >
              <Image
                src={remaining[0].image}
                alt={remaining[0].title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Tall Right Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl lg:row-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {remaining[2].title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {remaining[2].summary}
              </p>
              <Link
                href={`/services/${remaining[2].slug}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2D493B] hover:underline"
              >
                Learn more
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Link
              href={`/services/${remaining[2].slug}`}
              className="relative mt-6 block h-64 w-full overflow-hidden rounded-2xl lg:h-80"
            >
              <Image
                src={remaining[2].image}
                alt={remaining[2].title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Left White Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219]">
                {remaining[1].title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4B6358]">
                {remaining[1].summary}
              </p>
            </div>
            <Link
              href={`/services/${remaining[1].slug}`}
              className="relative mt-5 block h-44 w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={remaining[1].image}
                alt={remaining[1].title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Middle Green Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-[#2D493B] p-7 text-[#F3EADB] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#F3EADB]">
                {remaining[3].title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EADB]/80">
                {remaining[3].summary}
              </p>
            </div>
            <Link
              href={`/services/${remaining[3].slug}`}
              className="relative mt-5 block h-44 w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={remaining[3].image}
                alt={remaining[3].title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                quality={95}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </article>
        </div>

        <div className="mt-14 text-center">
          <ButtonLink href="/book-repair" variant="primary" size="lg">
            Book a Repair
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
