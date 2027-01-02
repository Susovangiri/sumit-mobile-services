"use client";

import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";

export function WhatsAppFloat() {
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Private Limited, I would like to enquire about a device repair."
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-2.5">
      <a
        href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
        aria-label={`Call ${BUSINESS_INFO.name}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(0,255,170,0.3)] bg-bg-card text-neon-highlight shadow-lg shadow-black/40 transition-transform hover:scale-105 md:hidden"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-accent-primary px-4 py-3 text-sm font-semibold text-bg-primary shadow-lg shadow-accent-primary/30 transition-transform hover:scale-105 hover:bg-neon-highlight"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
