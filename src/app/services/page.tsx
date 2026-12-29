import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Repair Services",
  description: `Mobile screen replacement, green/white line display repair, battery, charging port, water damage, motherboard chip-level & laptop hardware repair at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
};

export default function ServicesPage() {
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
            {BUSINESS_INFO.name}
          </span>
          <h1 className="mt-2 text-4xl font-bold text-text-primary sm:text-5xl">
            Our Repair Services
          </h1>
          <p className="mt-4 text-base text-text-secondary sm:text-lg">
            Complete smartphone, motherboard, and laptop hardware repair
            solutions in Shyambazar, Kolkata.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-neon-highlight/50"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/15 text-neon-highlight transition-colors group-hover:bg-accent-primary group-hover:text-bg-primary">
                  <ServiceIcon name={service.iconName} className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {service.summary}
                </p>
              </div>

              <Link
                href={`/services/${service.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary transition-colors hover:text-neon-highlight"
              >
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <ButtonLink href="/book-repair" variant="primary" size="lg">
            Book a Repair
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
