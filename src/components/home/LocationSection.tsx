"use client";

import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";

export function LocationSection() {
  const { isBn } = useLanguage();
  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="glass-card flex h-full flex-col justify-between rounded-3xl p-8">
              <div>
                <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
                  {isBn ? "দোকানে আসুন" : "Visit Our Shop"}
                </span>
                <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
                  {isBn ? "শ্যামবাজারে আমাদের ঠিকানা" : "Find Us in Shyambazar"}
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
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        {isBn ? "ইমেইল" : "Email"}
                      </p>
                      <a
                        href={`mailto:${BUSINESS_INFO.email}`}
                        className="mt-0.5 inline-block font-medium text-text-primary hover:text-neon-highlight"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">
                        Business Hours
                      </p>
                      <p className="mt-0.5">{BUSINESS_INFO.hours.weekdays}</p>
                      <p>{BUSINESS_INFO.hours.sunday}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                    <div>
                      <p className="font-semibold text-text-primary">Phone</p>
                      <div className="mt-0.5 flex flex-col gap-1">
                        <a
                          href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                          className="font-medium text-text-primary hover:text-neon-highlight"
                        >
                          {BUSINESS_INFO.phones.primary}
                        </a>
                        <a
                          href={formatPhoneHref(BUSINESS_INFO.phones.secondary)}
                          className="font-medium text-text-primary hover:text-neon-highlight"
                        >
                          {BUSINESS_INFO.phones.secondary}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <ButtonLink
                  href={BUSINESS_INFO.maps.searchUrl}
                  external
                  variant="secondary"
                  size="md"
                >
                  Open in Google Maps
                  <ExternalLink className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="relative min-h-[340px] overflow-hidden rounded-3xl border border-[rgba(0,255,170,0.25)] bg-bg-card">
            <a
              href={BUSINESS_INFO.maps.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#1a73e8] shadow-md transition-colors hover:bg-slate-50"
            >
              Sumit Mobile Private Limited, Shyambazar
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <iframe
              title="Sumit Mobile Private Limited Shyambazar Location"
              src={BUSINESS_INFO.maps.embedUrl}
              className="h-full min-h-[340px] w-full border-0"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
