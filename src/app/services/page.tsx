import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { ServicesPageClient } from "@/components/services/ServicesPageClient";

export const metadata: Metadata = {
  title: "Repair Services",
  description: `Mobile screen replacement, green/white line display repair, battery, charging port, water damage, motherboard chip-level & laptop hardware repair at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
