"use client";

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
    "Hello Sumit Mobile Services, I would like to get in touch regarding a repair."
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
                    : "Sumit Mobile Services — Shyambazar, Kolkata"}
                </p>
              </div>
              <div className="min-h-[360px] w-full flex-1 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card">
                <iframe
                  src="https://www.youtube.com/embed/zToP1U7rIoU?si=ZyL3xyb3Ag4Ppo2A&rel=0"
                  title="Sumit Mobile Services Repair Lab"
                  loading="eager"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full min-h-[360px] w-full border-0"
                />
              </div>
            </div>

            {/* Right: Contact Info Card */}
            <div className="glass-card flex flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div>
                <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
                  {isBn ? "সরাসরি যোগাযোগ" : "Get In Touch"}
                </span>
                <h2 className="mt-2 font-heading text-2xl font-bold text-text-primary sm:text-3xl">
                  {isBn
                    ? "সুমিত মোবাইল সার্ভিসেস"
                    : BUSINESS_INFO.name}
                </h2>

                <div className="mt-6 space-y-5 text-sm text-text-secondary">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        {isBn ? "ঠিকানা" : "Address"}
                      </p>
                      <p className="mt-0.5">{BUSINESS_INFO.address.full}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        {isBn ? "ফোন" : "Phone"}
                      </p>
                      <a
                        href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                        className="mt-0.5 block hover:text-text-primary"
                      >
                        {BUSINESS_INFO.phones.primary}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        {isBn ? "ইমেইল" : "Email"}
                      </p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="mt-0.5 block hover:text-text-primary"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        {isBn ? "দোকানের সময়" : "Shop Hours"}
                      </p>
                      <p className="mt-0.5">
                        {t(UI_TEXT.weekdaysHours, lang)}
                      </p>
                      <p className="mt-0.5">{t(UI_TEXT.sundayHours, lang)}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={whatsappUrl} external variant="primary" size="lg">
                  <MessageCircle className="h-4 w-4" />
                  {t(UI_TEXT.whatsapp, lang)}
                </ButtonLink>
                <ButtonLink
                  href={BUSINESS_INFO.maps.searchUrl}
                  external
                  variant="outline"
                  size="lg"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t(UI_TEXT.directions, lang)}
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Map */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.2)] bg-bg-card shadow-sm">
            <iframe
              title="Sumit Mobile Services Shyambazar Map"
              src="https://www.google.com/maps?q=Sumit+Mobile+Services+Shyambazar+Kolkata&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 sm:h-[420px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
