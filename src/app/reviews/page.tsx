import type { Metadata } from "next";
import { MessageCircle, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Customer feedback and repair experiences at ${BUSINESS_INFO.name} in Shyambazar, Kolkata.`,
};

const SAMPLE_REVIEWS = [
  {
    name: "Arjun Chatterjee",
    service: "Screen & Glass Replacement",
    rating: 5,
    comment:
      "Clean alignment and responsive touch after replacing my cracked phone display.",
  },
  {
    name: "Sneha Mukherjee",
    service: "Battery Replacement",
    rating: 4,
    comment:
      "Battery drain issue was diagnosed clearly at the bench and resolved the same day.",
  },
  {
    name: "Debashis Roy",
    service: "Water Damage Repair",
    rating: 5,
    comment:
      "Quick ultrasonic cleaning saved my phone after accidental rain exposure.",
  },
  {
    name: "Priya Das",
    service: "Charging Port Repair",
    rating: 4,
    comment:
      "Loose USB-C port was fixed cleanly—fast charging works reliably now.",
  },
  {
    name: "Subham Ghosh",
    service: "Laptop Hardware Repair",
    rating: 5,
    comment:
      "Thermal cleaning and SSD upgrade made my laptop run quiet and smooth again.",
  },
  {
    name: "Anirban Sen",
    service: "Motherboard & Chip-Level Repair",
    rating: 3,
    comment:
      "Explained the power-rail fault clearly before repairing my dead device.",
  },
];

export default function ReviewsPage() {
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Services, I would like to share feedback or enquire about a repair."
  );

  return (
    <section className="scroll-mt-20 bg-bg-primary pt-6 pb-16 sm:pt-8 sm:pb-24">
      <div className="container-shell">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Real devices,
            <br />
            <span className="font-serif italic text-[#0F7A52]">
              expertly repaired.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            Honest bench diagnostics, clean workmanship, and transparent pricing
            at {BUSINESS_INFO.name} in Shyambazar, Kolkata.
          </p>
        </div>

        {/* 3-Column Featured Review Cards */}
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
                    &ldquo;{review.comment}&rdquo;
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
                      {review.name}
                    </p>
                    <p
                      className={
                        isFeatured
                          ? "text-xs text-white/80"
                          : "text-xs text-[#0F7A52]"
                      }
                    >
                      {review.service}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Quote & CTA */}
        <div className="mt-12 text-center">
          <p className="font-serif text-base italic text-text-secondary/80 sm:text-lg">
            &ldquo;Your device deserves honest, chip-level care.&rdquo;
          </p>
          <div className="mt-5 flex justify-center">
            <ButtonLink
              href={whatsappUrl}
              external
              variant="primary"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" />
              Share Your Review on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
