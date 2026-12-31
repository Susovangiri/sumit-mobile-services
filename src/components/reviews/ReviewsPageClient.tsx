"use client";

import { MessageCircle, Star } from "lucide-react";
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
    "Hello Sumit Mobile Services, I would like to share feedback or enquire about a repair."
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

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review, idx) => {
            const isFeatured = idx === 1;
            const initials = review.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2);

            return (
              <article
                key={review.name}
                className={
                  isFeatured
                    ? "relative flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#0F7A52] to-[#064E34] p-7 text-white shadow-xl shadow-[#0F7A52]/20 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
                    : "relative flex flex-col justify-between rounded-3xl border border-[rgba(45,73,59,0.08)] bg-white p-7 text-text-primary shadow-[0_10px_35px_rgba(15,35,25,0.06)] transition-transform duration-200 hover:-translate-y-1 sm:p-8"
                }
              >
                {isFeatured && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 right-6 font-serif text-6xl leading-none text-white/15 select-none"
                  >
                    &rdquo;
                  </span>
                )}

                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={
                          isFeatured
                            ? i < review.rating
                              ? "h-4 w-4 fill-white text-white"
                              : "h-4 w-4 text-white/30"
                            : i < review.rating
                              ? "h-4 w-4 fill-[#0F7A52] text-[#0F7A52]"
                              : "h-4 w-4 text-[#0F7A52]/25"
                        }
                      />
                    ))}
                  </div>

                  <p
                    className={
                      isFeatured
                        ? "mt-5 text-sm leading-relaxed italic text-white/95 sm:text-[15px]"
                        : "mt-5 text-sm leading-relaxed italic text-text-secondary sm:text-[15px]"
                    }
                  >
                    &ldquo;{isBn ? review.bnComment : review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-3.5">
                  <div
                    className={
                      isFeatured
                        ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white"
                        : "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F7A52]/10 text-xs font-bold text-[#0F7A52]"
                    }
                  >
                    {initials}
                  </div>
                  <div>
                    <p
                      className={
                        isFeatured
                          ? "font-heading text-sm font-bold text-white"
                          : "font-heading text-sm font-bold text-text-primary"
                      }
                    >
                      {isBn ? review.bnName : review.name}
                    </p>
                    <p
                      className={
                        isFeatured
                          ? "text-xs text-white/80"
                          : "text-xs text-[#0F7A52]"
                      }
                    >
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
          <div className="mt-5 flex justify-center">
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
          </div>
        </div>
      </div>
    </section>
  );
}
