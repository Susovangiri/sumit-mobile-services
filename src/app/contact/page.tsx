import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${BUSINESS_INFO.name} at ${BUSINESS_INFO.address.full}. Call ${BUSINESS_INFO.phones.primary} or message on WhatsApp.`,
};

export default function ContactPage() {
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Services, I would like to get in touch regarding a repair."
  );

  return (
    <div className="bg-bg-primary">
      <section className="scroll-mt-20 pt-10 pb-12 sm:pt-12 sm:pb-14">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-base font-semibold text-[#2D493B] sm:text-lg">
              Visit our Shyambazar shop, call us directly, or send a message on
              WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-2">
            {/* Left: YouTube Video Box */}
            <div className="glass-card flex flex-col justify-between rounded-3xl p-4 sm:p-6">
              <div className="mb-4 px-1">
                <h2 className="font-heading text-xl font-bold text-text-primary sm:text-2xl">
                  Watch Our Repair Lab
                </h2>
                <p className="text-xs text-text-secondary sm:text-sm">
                  Sumit Mobile Services — Shyambazar, Kolkata
                </p>
              </div>
              <div className="min-h-[360px] w-full flex-1 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card">
                <iframe
                  src="https://www.youtube.com/embed/zToP1U7rIoU?si=ZyL3xyb3Ag4Ppo2A"
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full min-h-[360px] w-full border-0"
                />
              </div>
            </div>

            {/* Right: Contact Info Box */}
            <div className="flex w-full flex-col justify-between rounded-3xl border border-[rgba(45,73,59,0.28)] bg-[#FFFFFF] p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#2D493B] hover:shadow-xl hover:shadow-[#2D493B]/20 sm:p-10">
              <div className="space-y-5 text-sm text-text-secondary">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                  <div>
                    <p className="font-semibold text-text-primary">Address</p>
                    <p className="mt-0.5">{BUSINESS_INFO.address.full}</p>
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

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                  <div className="min-w-0">
                    <p className="font-semibold text-text-primary">Email</p>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="mt-0.5 inline-block break-all font-medium text-text-primary hover:text-neon-highlight"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary"
                  >
                    <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.908 1.448 5.503 3.713 7.204V22l3.402-1.868c.91.252 1.874.388 2.885.388 5.523 0 10-4.145 10-9.277C22 6.145 17.523 2 12 2zm1.005 12.467l-2.548-2.717-4.97 2.717 5.467-5.803 2.61 2.717 4.908-2.717-5.467 5.803z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-text-primary">Messenger</p>
                    <a
                      href="https://m.me/SUMITMOBILESALESANDSERVICE"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-text-primary hover:text-neon-highlight"
                    >
                      Sumit Mobile Service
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
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={whatsappUrl} external variant="primary" size="md">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </ButtonLink>
                <ButtonLink
                  href={BUSINESS_INFO.maps.searchUrl}
                  external
                  variant="outline"
                  size="md"
                >
                  Google Maps
                  <ExternalLink className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Map Box */}
      <section className="pb-16 sm:pb-20">
        <div className="container-shell">
          <div className="glass-card rounded-3xl p-4 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <div>
                <h2 className="font-heading text-xl font-bold text-text-primary sm:text-2xl">
                  Find Us in Shyambazar
                </h2>
                <p className="text-xs text-text-secondary sm:text-sm">
                  {BUSINESS_INFO.address.full}
                </p>
              </div>
              <ButtonLink
                href={BUSINESS_INFO.maps.searchUrl}
                external
                variant="primary"
                size="sm"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </ButtonLink>
            </div>
            <div className="relative min-h-[420px] w-full overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.2)] bg-bg-card">
              <a
                href={BUSINESS_INFO.maps.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#1a73e8] shadow-md transition-colors hover:bg-slate-50"
              >
                Sumit Mobile Services, Shyambazar
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <iframe
                title="Sumit Mobile Services Shyambazar Location"
                src={BUSINESS_INFO.maps.embedUrl}
                className="h-full min-h-[420px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
