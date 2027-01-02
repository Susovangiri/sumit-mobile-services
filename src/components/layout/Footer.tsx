"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { SERVICES } from "@/data/services";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_LABELS, SERVICES_BN, UI_TEXT, t } from "@/data/translations";

export function Footer() {
  const { lang, isBn } = useLanguage();
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Private Limited, I would like to enquire about a device repair.",
  );

  return (
    <footer className="border-t border-[rgba(15,61,46,0.2)] bg-[#0B2219] text-[#FAF3E8]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        {/* Top 4-column boxed grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              {t(NAV_LABELS["/services"], lang)}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    prefetch={true}
                    className="transition-colors hover:text-[#4ADE80]"
                  >
                    {isBn && SERVICES_BN[service.slug]
                      ? SERVICES_BN[service.slug].shortTitle
                      : service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              {t(UI_TEXT.footer.quickLinks, lang)}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#4ADE80]"
                  >
                    {NAV_LABELS[link.href]
                      ? t(NAV_LABELS[link.href], lang)
                      : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              {isBn ? "দোকানের সময়" : "Business Hours"}
            </div>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              <p>{t(UI_TEXT.weekdaysHours, lang)}</p>
              <p>{t(UI_TEXT.sundayHours, lang)}</p>
              <p className="pt-2 text-xs leading-relaxed text-[#F3EADB]/90">
                {BUSINESS_INFO.address.full}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              {isBn ? "যোগাযোগ" : "Contact"}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              <li>
                <a
                  href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                  className="transition-colors hover:text-[#4ADE80]"
                >
                  {BUSINESS_INFO.phones.primary}
                </a>
              </li>
              <li>
                <a
                  href={formatPhoneHref(BUSINESS_INFO.phones.secondary)}
                  className="transition-colors hover:text-[#4ADE80]"
                >
                  {BUSINESS_INFO.phones.secondary}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#4ADE80]"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.maps.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#4ADE80]"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Status & Quick Social/Map Bar */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 border-y border-[#FAF3E8]/15 py-5 text-center text-xs md:flex-row md:justify-between md:text-left">
          <div className="flex items-center justify-center gap-2 text-[#4ADE80]">
            <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
            <span>Shyambazar 5 Point Crossing • Kolkata 700004</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#FAF3E8]/90">
            <a
              href="https://www.youtube.com/@sumitmobileservice"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sumit Mobile Private Limited on YouTube"
              className="inline-flex items-center gap-2 hover:text-[#FAF3E8]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              <span>YouTube</span>
            </a>
            <a
              href="https://www.facebook.com/SUMITMOBILESALESANDSERVICE/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sumit Mobile Private Limited on Facebook"
              className="inline-flex items-center gap-2 hover:text-[#FAF3E8]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href="https://www.instagram.com/sumitmobile_service?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sumit Mobile Private Limited on Instagram"
              className="inline-flex items-center gap-2 hover:text-[#FAF3E8]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="h-5 w-5"
              >
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
              </svg>
              <span>Instagram</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-[#FAF3E8]"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Giant Full-Width Text Wordmark */}
        <div className=" overflow-hidden pt-6 pb-2 select-none">
          <Link
            href="/#hero"
            className="block w-full text-center font-heading text-[11vw] leading-[0.88] font-bold tracking-tighter text-[#FAF3E8] transition-opacity hover:opacity-90 lg:text-[9.2rem]"
          >
            Sumit Mobile
          </Link>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-xs text-[#F3EADB]/70 sm:flex-row">
          <p>{BUSINESS_INFO.aka}</p>
          <p>© 2026 {BUSINESS_INFO.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
