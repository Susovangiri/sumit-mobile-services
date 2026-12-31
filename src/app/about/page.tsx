import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { AboutPageClient } from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_INFO.name} (${BUSINESS_INFO.aka}) in Shyambazar, Kolkata — component-level smartphone and laptop hardware repair.`,
};

export default function AboutPage() {
  return <AboutPageClient />;
}
