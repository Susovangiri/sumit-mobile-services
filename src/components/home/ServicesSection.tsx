import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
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
              <article className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2D493B] hover:shadow-xl hover:shadow-[#2D493B]/20">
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
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D493B]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </Link>
                  <div className="p-6 pb-0">
                    <h3 className="font-heading text-lg font-bold text-text-primary">
                      {service.title}
                    </h3>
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
