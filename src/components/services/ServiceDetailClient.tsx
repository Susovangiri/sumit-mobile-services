"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import type { ServiceItem } from "@/types";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLanguage } from "@/context/LanguageContext";
import { SERVICES_BN, SERVICE_DETAILS_BN, UI_TEXT, t } from "@/data/translations";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { lang, isBn } = useLanguage();
  const bn = SERVICES_BN[service.slug];
  const bnDetails = SERVICE_DETAILS_BN[service.slug];
  const symptoms = isBn && bnDetails ? bnDetails.symptoms : service.symptoms;
  const processSteps =
    isBn && bnDetails ? bnDetails.processSteps : service.processSteps;
  const whatsappUrl = formatWhatsAppUrl(
    `Hello Sumit Mobile Services, I need help with ${service.title}.`
  );

  return (
    <section className="scroll-mt-24 bg-bg-primary pt-12 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-shell">
        <div className="mb-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary transition-colors hover:text-neon-highlight"
          >
            <ArrowLeft className="h-4 w-4" />
            {t(UI_TEXT.backToServices, lang)}
          </Link>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.2)] bg-bg-secondary sm:h-96">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                unoptimized
                className="object-cover"
              />
            </div>

            <h1 className="mt-5 text-3xl font-bold text-text-primary sm:text-4xl">
              {isBn && bn ? bn.title : service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              {isBn && bn ? bn.summary : service.description}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-lg font-bold text-text-primary">
                  {isBn ? "সাধারণ লক্ষণসমূহ" : "Common Symptoms"}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  {symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-lg font-bold text-text-primary">
                  {isBn ? "আমাদের রিপেয়ার প্রক্রিয়া" : "Our Repair Process"}
                </h2>
                <ol className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  {processSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-heading font-bold text-neon-highlight">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="glass-card sticky top-24 rounded-3xl p-7">
              <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
                {isBn ? "দ্রুত সহায়তা" : "Quick Assistance"}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold text-text-primary">
                {isBn ? "এই রিপেয়ার বুক করুন" : "Book This Repair"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {isBn
                  ? "আপনার ডিভাইসের মডেল ও সমস্যা জানান, অথবা আমাদের শ্যামবাজারের দোকানে সরাসরি চলে আসুন।"
                  : "Share your device model and issue, or visit our Shyambazar shop for a clear bench inspection."}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <ButtonLink href="/book-repair" variant="primary" size="lg">
                  {t(UI_TEXT.bookARepair, lang)}
                </ButtonLink>
                <ButtonLink href={whatsappUrl} external variant="accent" size="lg">
                  <MessageCircle className="h-4 w-4" />
                  {t(UI_TEXT.whatsapp, lang)}
                </ButtonLink>
                <ButtonLink
                  href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                  external
                  variant="outline"
                  size="lg"
                >
                  <Phone className="h-4 w-4" />
                  {BUSINESS_INFO.phones.primary}
                </ButtonLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
