"use client";

import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, t } from "@/data/translations";

export function FinalCtaSection() {
  const { lang } = useLanguage();
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Private Limited, I need help with a mobile/laptop repair.",
  );

  return (
    <section className="border-t border-[rgba(0,255,170,0.2)] bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary py-16 text-text-primary sm:py-20">
      <div className="container-shell text-center">
        <h2 className="mx-auto max-w-2xl text-3xl font-bold text-text-primary sm:text-4xl">
          {t(UI_TEXT.finalCta.title, lang)}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-text-secondary">
          {t(UI_TEXT.finalCta.subtitle, lang)}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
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
    </section>
  );
}
