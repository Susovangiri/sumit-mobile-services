import Link from "next/link";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { SERVICES } from "@/data/services";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";

export function Footer() {
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Services, I would like to enquire about a device repair."
  );

  return (
    <footer className="border-t border-[rgba(15,61,46,0.2)] bg-[#0B2219] text-[#FAF3E8]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-8 sm:px-6 lg:px-8">
        {/* Top 4-column boxed grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              Services
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#4ADE80]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              Quick Links
            </div>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#4ADE80]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              Business Hours
            </div>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-[#F3EADB]">
              <p>{BUSINESS_INFO.hours.weekdays}</p>
              <p>{BUSINESS_INFO.hours.sunday}</p>
              <p className="pt-2 text-xs leading-relaxed text-[#F3EADB]/90">
                {BUSINESS_INFO.address.full}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#FAF3E8]/15 bg-[#0F3D2E]/45 p-6">
            <div className="inline-flex items-center rounded-full bg-[#FAF3E8] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#0B2219] uppercase shadow-xs">
              Contact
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
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-[#FAF3E8]/15 py-4 text-xs">
          <div className="flex items-center gap-2 text-[#4ADE80]">
            <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
            <span>Shyambazar 5 Point Crossing • Kolkata 700004</span>
          </div>
          <div className="flex items-center gap-5 text-[#FAF3E8]/75">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF3E8]"
            >
              WhatsApp
            </a>
            <a
              href={BUSINESS_INFO.maps.searchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF3E8]"
            >
              Maps
            </a>
            <Link href="/book-repair" className="hover:text-[#FAF3E8]">
              Book Repair
            </Link>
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
