import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { Reveal } from "@/components/animations/Reveal";

export function ServicesSection() {
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
              Our Expertise
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              Repair Services
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Complete smartphone, motherboard, and laptop hardware repair
              solutions under one roof in Shyambazar.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.04}>
              <article className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:border-neon-highlight/50 hover:shadow-lg hover:shadow-accent-primary/15">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/15 text-neon-highlight transition-colors group-hover:bg-accent-primary group-hover:text-bg-primary">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                    {service.title}
                  </h3>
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
