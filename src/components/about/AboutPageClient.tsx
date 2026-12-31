"use client";

import Image from "next/image";
import { Cpu, Heart, ShieldCheck, Timer, Wrench } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SmoothAnchorLink } from "@/components/ui/SmoothAnchorLink";
import InfiniteSpiral from "@/components/ui/InfiniteSpiral";
import { useLanguage } from "@/context/LanguageContext";

const GALLERY_IMAGES = [
  {
    src: "/images/gallery/1.jpg",
    alt: "Sumit Mobile Services repair bench 1",
  },
  {
    src: "/images/gallery/2.jpg",
    alt: "Sumit Mobile Services repair bench 2",
  },
  {
    src: "/images/gallery/3.jpg",
    alt: "Sumit Mobile Services repair bench 3",
  },
  {
    src: "/images/gallery/4.jpg",
    alt: "Sumit Mobile Services repair bench 4",
  },
  {
    src: "/images/gallery/5.jpg",
    alt: "Sumit Mobile Services repair bench 5",
  },
  {
    src: "/images/gallery/6.jpg",
    alt: "Sumit Mobile Services repair bench 6",
  },
  {
    src: "/images/gallery/7.jpg",
    alt: "Sumit Mobile Services repair bench 7",
  },
  {
    src: "/images/gallery/8.jpg",
    alt: "Sumit Mobile Services repair bench 8",
  },
  {
    src: "/images/gallery/9.jpg",
    alt: "Sumit Mobile Services repair bench 9",
  },
  {
    src: "/images/gallery/914466959_1157051533498124_5631553533731761222_n.jpg",
    alt: "Sumit Mobile Services Shyambazar workshop",
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Safety & Security",
    bnTitle: "নিরাপত্তা ও সুরক্ষা",
    description:
      "ESD-safe bench handling, careful device storage, and strict privacy respect for your personal data during every repair.",
    bnDescription:
      "ESD-নিরাপদ বেঞ্চ হ্যান্ডলিং, যত্নসহকারে ডিভাইস সংরক্ষণ এবং প্রতিটি রিপেয়ারের সময় আপনার ব্যক্তিগত তথ্যের সম্পূর্ণ গোপনীয়তা।",
  },
  {
    icon: Timer,
    title: "Respect for Your Time",
    bnTitle: "সময়ের মূল্য",
    description:
      "Clear inspection timelines and realistic turnaround updates so you are never left guessing about your device.",
    bnDescription:
      "স্পষ্ট পরীক্ষার সময়সীমা এবং বাস্তবসম্মত ডেলিভারি আপডেট, যাতে আপনার ডিভাইস নিয়ে কোনো অনিশ্চয়তা না থাকে।",
  },
  {
    icon: Cpu,
    title: "Technical Excellence",
    bnTitle: "কারিগরি দক্ষতা",
    description:
      "Component-level micro-soldering, display diagnostics, and hardware testing handled by experienced bench technicians.",
    bnDescription:
      "অভিজ্ঞ বেঞ্চ টেকনিশিয়ান দ্বারা কম্পোনেন্ট-লেভেল মাইক্রো-সোল্ডারিং, ডিসপ্লে ডায়াগনোসিস এবং হার্ডওয়্যার টেস্টিং।",
  },
  {
    icon: Heart,
    title: "Community First",
    bnTitle: "গ্রাহকই প্রথম",
    description:
      "Honest repair advice for Shyambazar and North Kolkata customers—we explain the issue clearly before starting any work.",
    bnDescription:
      "শ্যামবাজার ও উত্তর কলকাতার গ্রাহকদের জন্য সৎ পরামর্শ—কাজ শুরু করার আগেই আমরা সমস্যাটি স্পষ্টভাবে বুঝিয়ে বলি।",
  },
];

export function AboutPageClient() {
  const { isBn } = useLanguage();

  return (
    <section className="bg-bg-primary pt-10 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-shell">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-widest text-[#2D493B] uppercase">
              {isBn
                ? `আমাদের সম্পর্কে — ${BUSINESS_INFO.name}`
                : `ABOUT ${BUSINESS_INFO.name}`}
            </span>

            <h1 className="mt-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
              {isBn ? (
                <>
                  শ্যামবাজারের বিশ্বস্ত মোবাইল ও ল্যাপটপ{" "}
                  <span className="text-[#2D493B]">রিপেয়ার</span> সার্ভিস
                </>
              ) : (
                <>
                  Shyambazar&apos;s Trusted Mobile &amp; Laptop{" "}
                  <span className="text-[#2D493B]">Repair</span> Service
                </>
              )}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              {isBn
                ? `${BUSINESS_INFO.name} (${BUSINESS_INFO.aka}) শ্যামবাজার, কলকাতায় স্মার্টফোন ও ল্যাপটপের জন্য নির্ভরযোগ্য কম্পোনেন্ট-লেভেল রিপেয়ার সমাধান দিয়ে থাকে। ফাটা স্ক্রিন ও ব্যাটারি পরিবর্তন থেকে শুরু করে ওয়াটার ড্যামেজ ও চিপ-লেভেল মাদারবোর্ড ডায়াগনোসিস—প্রতিটি ডিভাইস যত্নসহকারে পরীক্ষা করে তবেই রিপেয়ার করা হয়।`
                : `${BUSINESS_INFO.name} (${BUSINESS_INFO.aka}) provides practical, component-level repair solutions for smartphones and laptops in Shyambazar, Kolkata. From cracked screens and battery replacements to water damage and chip-level motherboard diagnostics, we inspect every device carefully before recommending a repair.`}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink href="/book-repair" variant="primary" size="lg">
                {isBn ? "রিপেয়ার বুক করুন" : "Book a Repair"}
              </ButtonLink>
              <SmoothAnchorLink
                targetId="our-pillars"
                className="inline-flex items-center justify-center rounded-xl border border-[rgba(45,73,59,0.25)] bg-bg-card/85 px-6 py-3.5 text-base font-medium text-text-primary transition-colors hover:border-[#2D493B] hover:bg-bg-card"
              >
                {isBn ? "আমাদের লক্ষ্য" : "Our Mission"}
              </SmoothAnchorLink>
              <SmoothAnchorLink
                targetId="our-gallery"
                className="inline-flex items-center justify-center rounded-xl bg-[#FF5E00] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-lg shadow-[#FF5E00]/45 transition-opacity hover:opacity-95"
              >
                {isBn ? "ফটো গ্যালারি" : "Our Gallery"}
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
              <span>
                {isBn ? "দক্ষ টেকনিশিয়ান" : "Professional Technician"}
              </span>
            </div>
          </div>
        </div>

        {/* Our Photo Gallery */}
        <div id="our-gallery" className="mt-20 scroll-mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-[#2D493B] uppercase">
              {isBn ? "আমাদের ফটো গ্যালারি" : "Our Photo Gallery"}
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              {isBn
                ? "আমাদের শ্যামবাজার ওয়ার্কশপের ঝলক"
                : "Inside Our Shyambazar Workshop"}
            </h2>
          </div>

          <div className="relative mt-8 h-[520px] w-full overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.16)] bg-bg-card/50">
            <InfiniteSpiral
              items={GALLERY_IMAGES}
              animationMode="all"
              speed={0.55}
              radius={190}
              cardWidth={150}
              cardHeight={150}
              verticalSpacing={75}
              perspective={1000}
              cardRadius={12}
              centerScale={1.25}
              edgeBlur={5}
              cardsPerTurn={7}
              pauseOnHover
            />
          </div>
        </div>

        {/* Our Pillars */}
        <div id="our-pillars" className="mt-20 scroll-mt-24">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
                  {isBn
                    ? "কেন গ্রাহকরা সুমিত মোবাইল সার্ভিসেস বেছে নেন"
                    : `Why Customers Choose ${BUSINESS_INFO.name}`}
                </h2>
                <p className="mt-3 text-base text-text-secondary">
                  {isBn
                    ? "আমরা কাজের মানকে সর্বোচ্চ গুরুত্ব দিই, কারণ আপনার ডিভাইস শুধু একটি গ্যাজেট নয়—এটি আপনার কাজ, পরিবার এবং জীবনের সাথে সংযোগের মাধ্যম।"
                    : "We hold ourselves to a higher standard because your device is more than a gadget — it's your connection to work, family, and life."}
                </p>
              </div>
              <div className="relative mt-6 min-h-[260px] flex-1 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.18)] shadow-md">
                <Image
                  src="/images/gallery/4.jpg"
                  alt="Sumit Mobile Services repair bench"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="glass-card flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-primary/15 text-[#2D493B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                        {isBn ? pillar.bnTitle : pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                        {isBn ? pillar.bnDescription : pillar.description}
                      </p>
                    </div>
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
