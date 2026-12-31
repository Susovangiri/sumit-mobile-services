import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { BookRepairPageClient } from "@/components/booking/BookRepairPageClient";

export const metadata: Metadata = {
  title: "Book Repair",
  description: `Send a mobile or laptop repair enquiry to ${BUSINESS_INFO.name} in Shyambazar, Kolkata via WhatsApp.`,
};

export default function BookRepairPage() {
  return <BookRepairPageClient />;
}
