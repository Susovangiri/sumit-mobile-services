"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICES_BN } from "@/data/translations";

export function ServicesPageClient() {
  const { isBn } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    SERVICES.forEach((s) => {
      router.prefetch(`/services/${s.slug}`);
    });
  }, [router]);

  const getTitle = (slug: string, fallback: string) =>
    isBn && SERVICES_BN[slug] ? SERVICES_BN[slug].title : fallback;
  const getSummary = (slug: string, fallback: string) =>
    isBn && SERVICES_BN[slug] ? SERVICES_BN[slug].summary : fallback;

  const featuredWide = SERVICES[0];
  const featuredTall = SERVICES[6];
  const bentoLeft = SERVICES[2];
  const bentoGreen = SERVICES[7];
  const remaining = [SERVICES[1], SERVICES[3], SERVICES[4], SERVICES[5]];

  const bookNowText = isBn ? "এখনই বুক করুন" : "Book Now";
  const learnMoreText = isBn ? "বিস্তারিত দেখুন" : "Learn more";

  return (
    <div className="bg-bg-primary">
      {/* Full-Width & Full-Height Video Hero Section (starts below header) */}
      <section className="relative -mt-16 flex min-h-[100svh] items-end overflow-hidden bg-bg-primary pb-8 sm:pb-12">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-top"
        >
          <source src="/images/hero/service hero.mp4" type="video/mp4" />
        </video>
        <div className="container-shell relative z-10">
          <div className="ml-auto max-w-xl rounded-2xl bg-[#F3EADB]/45 p-5 text-left backdrop-blur-xs sm:p-6">
            <h1 className="text-3xl font-bold text-[#0B2219] sm:text-5xl">
              {isBn ? "আমাদের রিপেয়ার সার্ভিসসমূহ" : "Our Repair Services"}
            </h1>
            <p className="mt-3 text-sm font-medium text-[#2D493B] sm:text-base">
              {isBn
                ? "শ্যামবাজার, কলকাতায় সম্পূর্ণ স্মার্টফোন, মাদারবোর্ড এবং ল্যাপটপ হার্ডওয়্যার রিপেয়ার সমাধান।"
                : "Complete smartphone, motherboard, and laptop hardware repair solutions in Shyambazar, Kolkata."}
            </p>
          </div>
        </div>
      </section>

      <section className="scroll-mt-20 bg-bg-primary pt-10 pb-16 sm:pt-12 sm:pb-20">
        <div className="container-shell">

        {/* Bento Grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Top-Left Wide Card */}
          <article className="group grid items-center gap-6 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-gradient-to-br from-[#EAEED8] to-[#DCE4C6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl sm:grid-cols-2 lg:col-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {getTitle(featuredWide.slug, featuredWide.title)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(featuredWide.slug, featuredWide.summary)}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-5 py-2.5 text-xs font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
                >
                  {bookNowText}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/services/${featuredWide.slug}`}
                  className="inline-flex items-center rounded-full border border-[rgba(45,73,59,0.2)] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0B2219] shadow-xs transition-colors hover:bg-[#F3EADB]"
                >
                  {learnMoreText}
                </Link>
              </div>
            </div>
            <Link
              href={`/services/${featuredWide.slug}`}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#FFFFFF]"
            >
              <Image
                src={featuredWide.image}
                alt={featuredWide.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Right Tall Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl lg:row-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {getTitle(featuredTall.slug, featuredTall.title)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(featuredTall.slug, featuredTall.summary)}
              </p>
              <Link
                href={`/services/${featuredTall.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2219] transition-colors hover:text-[#2D493B]"
              >
                {learnMoreText}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <Link
              href={`/services/${featuredTall.slug}`}
              className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#F3EADB]"
            >
              <Image
                src={featuredTall.image}
                alt={featuredTall.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Left White Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B2219] sm:text-2xl">
                {getTitle(bentoLeft.slug, bentoLeft.title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(bentoLeft.slug, bentoLeft.summary)}
              </p>
            </div>
            <Link
              href={`/services/${bentoLeft.slug}`}
              className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#F3EADB]"
            >
              <Image
                src={bentoLeft.image}
                alt={bentoLeft.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Middle Green Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.25)] bg-gradient-to-br from-[#2D493B] to-[#3B624E] p-7 text-[#F3EADB] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#F3EADB] sm:text-2xl">
                {getTitle(bentoGreen.slug, bentoGreen.title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F3EADB]/85">
                {getSummary(bentoGreen.slug, bentoGreen.summary)}
              </p>
            </div>
            <Link
              href={`/services/${bentoGreen.slug}`}
              className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F3EADB]/20 bg-[#0B2219]"
            >
              <Image
                src={bentoGreen.image}
                alt={bentoGreen.title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>
        </div>

        {/* Second Bento Grid for Remaining 4 Services */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {/* Top-Left Wide Card */}
          <article className="group grid items-center gap-6 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-gradient-to-br from-[#EAEED8] to-[#DCE4C6] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl sm:grid-cols-2 lg:col-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {getTitle(remaining[0].slug, remaining[0].title)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(remaining[0].slug, remaining[0].summary)}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/book-repair"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2D493B] px-5 py-2.5 text-xs font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
                >
                  {bookNowText}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/services/${remaining[0].slug}`}
                  className="inline-flex items-center rounded-full border border-[rgba(45,73,59,0.2)] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold text-[#0B2219] shadow-xs transition-colors hover:bg-[#F3EADB]"
                >
                  {learnMoreText}
                </Link>
              </div>
            </div>
            <Link
              href={`/services/${remaining[0].slug}`}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#FFFFFF]"
            >
              <Image
                src={remaining[0].image}
                alt={remaining[0].title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Right Tall Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl lg:row-span-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {getTitle(remaining[3].slug, remaining[3].title)}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(remaining[3].slug, remaining[3].summary)}
              </p>
              <Link
                href={`/services/${remaining[3].slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2219] transition-colors hover:text-[#2D493B]"
              >
                {learnMoreText}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <Link
              href={`/services/${remaining[3].slug}`}
              className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#F3EADB]"
            >
              <Image
                src={remaining[3].image}
                alt={remaining[3].title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Left White Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] bg-[#FFFFFF] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#0B2219] sm:text-2xl">
                {getTitle(remaining[1].slug, remaining[1].title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B6358]">
                {getSummary(remaining[1].slug, remaining[1].summary)}
              </p>
            </div>
            <Link
              href={`/services/${remaining[1].slug}`}
              className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.14)] bg-[#F3EADB]"
            >
              <Image
                src={remaining[1].image}
                alt={remaining[1].title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>

          {/* Bottom-Middle Green Card */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.25)] bg-gradient-to-br from-[#2D493B] to-[#3B624E] p-7 text-[#F3EADB] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#F3EADB] sm:text-2xl">
                {getTitle(remaining[2].slug, remaining[2].title)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F3EADB]/85">
                {getSummary(remaining[2].slug, remaining[2].summary)}
              </p>
            </div>
            <Link
              href={`/services/${remaining[2].slug}`}
              className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#F3EADB]/20 bg-[#0B2219]"
            >
              <Image
                src={remaining[2].image}
                alt={remaining[2].title}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </Link>
          </article>
        </div>
        </div>
      </section>
    </div>
  );
}
