"use client";

import { MapPin, MessageCircle, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLanguage } from "@/context/LanguageContext";

const SAMPLE_REVIEWS = [
  {
    name: "Arjun Chatterjee",
    bnName: "অর্জুন চ্যাটার্জী",
    service: "Screen & Glass Replacement",
    bnService: "স্ক্রিন ও গ্লাস প্রতিস্থাপন",
    rating: 5,
    comment:
      "Clean alignment and responsive touch after replacing my cracked phone display.",
    bnComment:
      "আমার ফাটা ফোনের ডিসপ্লে পাল্টানোর পর নিখুঁত ফিটিং ও স্মুথ টাচ পেয়েছি।",
  },
  {
    name: "Sneha Mukherjee",
    bnName: "স্নেহা মুখার্জী",
    service: "Battery Replacement",
    bnService: "ব্যাটারি প্রতিস্থাপন",
    rating: 4,
    comment:
      "Battery drain issue was diagnosed clearly at the bench and resolved the same day.",
    bnComment:
      "ব্যাটারি ড্রেইন সমস্যাটা বেঞ্চে পরিষ্কারভাবে পরীক্ষা করে সেদিনই ঠিক করে দেওয়া হয়েছে।",
  },
  {
    name: "Debashis Roy",
    bnName: "দেবাশীষ রায়",
    service: "Water Damage Repair",
    bnService: "ওয়াটার ড্যামেজ রিপেয়ার",
    rating: 5,
    comment:
      "Quick ultrasonic cleaning saved my phone after accidental rain exposure.",
    bnComment:
      "বৃষ্টিতে ভিজে যাওয়ার পর দ্রুত আল্ট্রাসোনিক ক্লিনিং করে আমার ফোনটি বাঁচানো গেছে।",
  },
  {
    name: "Priya Das",
    bnName: "প্রিয়া দাস",
    service: "Charging Port Repair",
    bnService: "চার্জিং পোর্ট রিপেয়ার",
    rating: 4,
    comment:
      "Loose USB-C port was fixed cleanly—fast charging works reliably now.",
    bnComment:
      "ঢিলে USB-C পোর্টটি নিখুঁতভাবে ঠিক করা হয়েছে—এখন ফাস্ট চার্জিং সুন্দর কাজ করছে।",
  },
  {
    name: "Subham Ghosh",
    bnName: "শুভম ঘোষ",
    service: "Laptop Hardware Repair",
    bnService: "ল্যাপটপ হার্ডওয়্যার রিপেয়ার",
    rating: 5,
    comment:
      "Thermal cleaning and SSD upgrade made my laptop run quiet and smooth again.",
    bnComment:
      "থার্মাল ক্লিনিং এবং SSD আপগ্রেডের পর আমার ল্যাপটপ আবার নতুনের মতো স্মুথ চলছে।",
  },
  {
    name: "Anirban Sen",
    bnName: "অনির্বাণ সেন",
    service: "Motherboard & Chip-Level Repair",
    bnService: "মাদারবোর্ড ও চিপ-লেভেল রিপেয়ার",
    rating: 3,
    comment:
      "Explained the power-rail fault clearly before repairing my dead device.",
    bnComment:
      "আমার ডেড ডিভাইসটি ঠিক করার আগে পাওয়ার-রেলের সমস্যাটা স্পষ্টভাবে বুঝিয়ে দিয়েছেন।",
  },
];

export function ReviewsPageClient() {
  const { isBn } = useLanguage();
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Private Limited, I would like to share feedback or enquire about a repair."
  );

  return (
    <section className="scroll-mt-20 bg-bg-primary pt-6 pb-16 sm:pt-8 sm:pb-24">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            {isBn ? "আসল ডিভাইস," : "Real devices,"}
            <br />
            <span className="font-serif italic text-[#0F7A52]">
              {isBn ? "দক্ষ হাতে রিপেয়ার।" : "expertly repaired."}
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            {isBn
              ? `শ্যামবাজার, কলকাতায় ${BUSINESS_INFO.name}-এ সৎ বেঞ্চ ডায়াগনোসিস, নিখুঁত কাজ এবং স্বচ্ছ মূল্য।`
              : `Honest bench diagnostics, clean workmanship, and transparent pricing at ${BUSINESS_INFO.name} in Shyambazar, Kolkata.`}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Left Tall Dark Green Featured Card */}
          {(() => {
            const r = SAMPLE_REVIEWS[0];
            const initials = r.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2);
            return (
              <article className="flex flex-col justify-between rounded-3xl bg-[#064E34] p-7 text-white shadow-xl lg:col-span-4 lg:row-span-2 sm:p-8">
                <div>
                  <span className="font-serif text-4xl leading-none text-white/40">
                    &ldquo;
                  </span>
                  <p className="mt-3 text-base leading-relaxed text-white/95">
                    {isBn ? r.bnComment : r.comment}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < r.rating
                            ? "h-4 w-4 fill-amber-400 text-amber-400"
                            : "h-4 w-4 text-white/30"
                        }
                      />
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white">
                      {initials}
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-white">
                        {isBn ? r.bnName : r.name}
                      </p>
                      <p className="text-xs text-white/75">
                        {isBn ? r.bnService : r.service}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })()}

          {/* Top-Right 2 White Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {SAMPLE_REVIEWS.slice(1, 3).map((review) => {
              const initials = review.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2);
              return (
                <article
                  key={review.name}
                  className="flex flex-col justify-between rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-md sm:p-7"
                >
                  <div>
                    <span className="font-serif text-3xl leading-none text-[#064E34]/30">
                      &ldquo;
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {isBn ? review.bnComment : review.comment}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F7A52]/10 text-xs font-bold text-[#0F7A52]">
                      {initials}
                    </div>
                    <div>
                      <p className="font-heading text-sm font-bold text-text-primary">
                        {isBn ? review.bnName : review.name}
                      </p>
                      <p className="text-xs text-[#0F7A52]">
                        {isBn ? review.bnService : review.service}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom-Right Stats Bar */}
          <div className="grid grid-cols-3 gap-4 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-md sm:p-7 lg:col-span-8">
            <div>
              <p className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {isBn ? "১,০০০+" : "1,000+"}
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                {isBn ? "সন্তুষ্ট গ্রাহক" : "Happy Customers"}
              </p>
            </div>
            <div>
              <p className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {isBn ? "৪.৬★" : "4.6★"}
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                {isBn ? "গুগল রেটিং" : "Google Rating"}
              </p>
            </div>
            <div>
              <p className="font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                {isBn ? "১০০%" : "100%"}
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                {isBn ? "বেঞ্চ টেস্টেড" : "Bench Tested"}
              </p>
            </div>
          </div>
        </div>

        {/* Remaining 3 Review Cards */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {SAMPLE_REVIEWS.slice(3).map((review) => {
            const initials = review.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2);

            return (
              <article
                key={review.name}
                className="flex flex-col justify-between rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          i < review.rating
                            ? "h-4 w-4 fill-[#0F7A52] text-[#0F7A52]"
                            : "h-4 w-4 text-[#0F7A52]/25"
                        }
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                    &ldquo;{isBn ? review.bnComment : review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F7A52]/10 text-xs font-bold text-[#0F7A52]">
                    {initials}
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-text-primary">
                      {isBn ? review.bnName : review.name}
                    </p>
                    <p className="text-xs text-[#0F7A52]">
                      {isBn ? review.bnService : review.service}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="font-serif text-base italic text-text-secondary/80 sm:text-lg">
            {isBn
              ? "“আপনার ডিভাইস সৎ ও চিপ-লেভেল যত্ন পাওয়ার যোগ্য।”"
              : "“Your device deserves honest, chip-level care.”"}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5">
            <ButtonLink
              href={whatsappUrl}
              external
              variant="primary"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" />
              {isBn
                ? "হোয়াটসঅ্যাপে আপনার রিভিউ শেয়ার করুন"
                : "Share Your Review on WhatsApp"}
            </ButtonLink>
            <ButtonLink
              href="https://www.google.com/maps/place/Sumit+Mobile+Services/@22.6024097,88.3730101,18z/data=!4m18!1m9!3m8!1s0x3a027760ee4b6a71:0x367869866b68262f!2sSumit+Mobile+Services!8m2!3d22.6015158!4d88.3720901!9m1!1b1!16s%2Fg%2F11qmr7xdxl!3m7!1s0x3a027760ee4b6a71:0x367869866b68262f!8m2!3d22.6015158!4d88.3720901!9m1!1b1!16s%2Fg%2F11qmr7xdxl?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
              external
              variant="outline"
              size="lg"
            >
              <MapPin className="h-4 w-4" />
              {isBn ? "গুগল ম্যাপে রিভিউ দিন" : "Review on Google Maps"}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
