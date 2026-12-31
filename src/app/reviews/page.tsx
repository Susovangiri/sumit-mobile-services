import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";
import { ReviewsPageClient } from "@/components/reviews/ReviewsPageClient";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Customer feedback and repair experiences at ${BUSINESS_INFO.name} in Shyambazar, Kolkata.`,
};

export default function ReviewsPage() {
  return <ReviewsPageClient />;
}
