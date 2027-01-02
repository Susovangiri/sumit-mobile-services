"use client";

import Image from "next/image";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, t } from "@/data/translations";

export function ContactPageClient() {
  const { lang, isBn } = useLanguage();
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Private Limited, I would like to get in touch regarding a repair."
  );

  return (
    <div className="bg-bg-primary">
      <section className="scroll-mt-20 pt-10 pb-12 sm:pt-12 sm:pb-14">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
              {isBn ? "যোগাযোগ করুন" : "Contact Us"}
            </h1>
            <p className="mt-4 text-base font-semibold text-[#2D493B] sm:text-lg">
              {isBn
                ? "আমাদের শ্যামবাজারের দোকানে আসুন, সরাসরি কল করুন অথবা হোয়াটসঅ্যাপে মেসেজ পাঠান।"
                : "Visit our Shyambazar shop, call us directly, or send a message on WhatsApp."}
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-2">
            {/* Left: YouTube Video Box */}
            <div className="glass-card flex flex-col justify-between rounded-3xl p-4 sm:p-6">
              <div className="mb-4 px-1">
                <h2 className="font-heading text-xl font-bold text-text-primary sm:text-2xl">
                  {isBn ? "আমাদের রিপেয়ার ল্যাব দেখুন" : "Watch Our Repair Lab"}
                </h2>
                <p className="text-xs text-text-secondary sm:text-sm">
                  {isBn
                    ? "সুমিত মোবাইল সার্ভিসেস — শ্যামবাজার, কলকাতা"
                    : "Sumit Mobile Private Limited — Shyambazar, Kolkata"}
                </p>
              </div>
              <div className="min-h-[360px] w-full flex-1 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card">
                <iframe
                  src="https://www.youtube.com/embed/zToP1U7rIoU?si=ZyL3xyb3Ag4Ppo2A&rel=0"
                  title="Sumit Mobile Private Limited Repair Lab"
                  loading="eager"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full min-h-[360px] w-full border-0"
                />
              </div>
            </div>

            {/* Right: Contact Info Card with Full-Box Storefront Banner */}
            <div className="relative overflow-hidden rounded-3xl border border-emerald-950/10 bg-white shadow-xl">
              <Image
                src="/images/hero/Modern Mobile Storefront Banner.png"
                alt="Sumit Mobile Private Limited Storefront"
                fill
                loading="eager"
                unoptimized
                className="object-cover object-right"
              />
              <div className="relative z-10 flex h-full flex-col justify-between bg-gradient-to-r from-white/95 via-white/85 to-transparent p-6 sm:max-w-[62%] sm:bg-none sm:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B4F39] px-3.5 py-1 text-[11px] font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5" />
                    {isBn ? "যোগাযোগের তথ্য" : "Contact Information"}
                  </span>

                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B2219] sm:text-3xl">
                    {isBn ? (
                      <>
                        আমাদের{" "}
                        <span className="text-[#0F7A52]">সার্ভিস সেন্টার</span>
                      </>
                    ) : (
                      <>
                        Visit Our{" "}
                        <span className="text-[#0F7A52]">Service Center</span>
                      </>
                    )}
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-[#4B6358] sm:text-sm">
                    {isBn
                      ? "যেকোনো প্রশ্ন, সাপোর্ট বা সার্ভিস সংক্রান্ত সহায়তার জন্য আমাদের সাথে যোগাযোগ করুন।"
                      : "Get in touch with us for any query, support or service related assistance."}
                  </p>

                  <div className="mt-5 space-y-3.5 text-xs text-[#4B6358] sm:text-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#0B4F39]">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F7A52]">
                          {isBn ? "আমাদের ঠিকানা" : "Our Address"}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed">
                          {BUSINESS_INFO.address.full}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#0B4F39]">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F7A52]">
                          {isBn ? "ফোন" : "Phone"}
                        </p>
                        <a
                          href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                          className="mt-0.5 block text-xs hover:text-[#0B2219]"
                        >
                          {BUSINESS_INFO.phones.primary}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#0B4F39]">
                        <Mail className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F7A52]">
                          {isBn ? "ইমেইল" : "Email"}
                        </p>
                        <a
                          href={`mailto:${BUSINESS_INFO.email}`}
                          className="mt-0.5 block text-xs break-all hover:text-[#0B2219]"
                        >
                          {BUSINESS_INFO.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[#0B4F39]">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F7A52]">
                          {isBn ? "দোকানের সময়" : "Shop Hours"}
                        </p>
                        <p className="mt-0.5 text-xs">
                          {t(UI_TEXT.weekdaysHours, lang)}
                        </p>
                        <p className="mt-0.5 text-xs">
                          {t(UI_TEXT.sundayHours, lang)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <ButtonLink
                    href={whatsappUrl}
                    external
                    variant="primary"
                    size="sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t(UI_TEXT.whatsapp, lang)}
                  </ButtonLink>
                  <ButtonLink
                    href={BUSINESS_INFO.maps.searchUrl}
                    external
                    variant="outline"
                    size="sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {t(UI_TEXT.directions, lang)}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Map */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.2)] bg-bg-card shadow-sm">
            <iframe
              title="Sumit Mobile Private Limited Shyambazar Map"
              src="https://www.google.com/maps?q=Sumit+Mobile+Services+Shyambazar+Kolkata&output=embed"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
