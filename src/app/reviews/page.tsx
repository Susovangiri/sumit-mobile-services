import type { Metadata } from "next";
import { ExternalLink, MessageCircle, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatWhatsAppUrl } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Read verified Google Reviews for ${BUSINESS_INFO.name} in Shyambazar, Kolkata.`,
};

export default function ReviewsPage() {
  const whatsappUrl = formatWhatsAppUrl(
    "Hello Sumit Mobile Services, I would like to share feedback or enquire about a repair."
  );

  return (
    <section className="bg-bg-primary pt-8 pb-16 sm:pt-10 sm:pb-24">
      <div className="container-shell">
        <div className="glass-card mx-auto max-w-3xl rounded-3xl p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-primary/15 text-neon-highlight">
            <Star className="h-7 w-7 fill-accent-primary text-accent-primary" />
          </div>

          <span className="mt-5 inline-block text-xs font-semibold tracking-widest text-neon-highlight uppercase">
            Verified Feedback
          </span>
          <h1 className="mt-2 text-3xl font-bold text-text-primary sm:text-5xl">
            Customer Reviews
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary">
            We do not display unverified or fabricated testimonials. You can
            read genuine customer reviews for {BUSINESS_INFO.name} directly on
            our Google Maps profile.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ButtonLink
              href={BUSINESS_INFO.maps.searchUrl}
              external
              variant="primary"
              size="lg"
            >
              View Google Reviews
              <ExternalLink className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href={whatsappUrl}
              external
              variant="outline"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" />
              Message on WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
