import type { Metadata } from "next";
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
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
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
            Get In Touch
          </span>
          <h1 className="mt-2 text-4xl font-bold text-text-primary sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-base text-text-secondary">
            Visit our Shyambazar shop, call us directly, or send a message on
            WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
          <div className="glass-card flex flex-col justify-between rounded-3xl p-8">
            <div className="space-y-6 text-sm text-text-secondary">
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

            <div className="mt-8 flex flex-wrap gap-3">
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

          <div className="min-h-[360px] overflow-hidden rounded-3xl border border-[rgba(214,173,101,0.28)] bg-bg-card">
            <iframe
              title="Sumit Mobile Services Shyambazar Location"
              src={BUSINESS_INFO.maps.embedUrl}
              className="h-full min-h-[360px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
