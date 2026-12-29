import { ExternalLink, Star } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/animations/Reveal";

export function ReviewsSection() {
  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="glass-card mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-primary/15 text-neon-highlight">
              <Star className="h-6 w-6 fill-accent-primary text-accent-primary" />
            </div>
            <h2 className="mt-4 text-3xl font-bold text-text-primary sm:text-4xl">
              Customer Reviews
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Read verified customer feedback for {BUSINESS_INFO.name} directly
              on Google Maps.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink
                href={BUSINESS_INFO.maps.searchUrl}
                external
                variant="primary"
                size="lg"
              >
                View Google Reviews
                <ExternalLink className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/reviews" variant="outline" size="lg">
                Reviews Page
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
