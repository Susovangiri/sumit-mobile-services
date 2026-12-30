import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Repair Services",
  description: `Mobile screen replacement, green/white line display repair, battery, charging port, water damage, motherboard chip-level & laptop hardware repair at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
};

export default function ServicesPage() {
  return (
    <section className="bg-bg-primary pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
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
              className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-neon-highlight/50"
            >
              <div>
                <Link
                  href={`/services/${service.slug}`}
                  className="relative block h-56 w-full overflow-hidden sm:h-60"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={95}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 pb-0">
                  <h2 className="font-heading text-lg font-bold text-text-primary">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {service.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-5">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary transition-colors hover:text-neon-highlight"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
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
