import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { ContactPageClient } from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${BUSINESS_INFO.name} at ${BUSINESS_INFO.address.full}. Call ${BUSINESS_INFO.phones.primary} or message on WhatsApp.`,
};

export default function ContactPage() {
  return <ContactPageClient />;
}
