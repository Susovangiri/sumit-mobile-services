"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { Reveal } from "@/components/animations/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, SERVICES_BN, t } from "@/data/translations";

export function ServicesSection() {
  const { lang, isBn } = useLanguage();
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
              {t(UI_TEXT.servicesSection.eyebrow, lang)}
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              {t(UI_TEXT.servicesSection.title, lang)}
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              {t(UI_TEXT.servicesSection.subtitle, lang)}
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
                      unoptimized
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2D493B]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </Link>
                  <div className="p-6 pb-0">
                    <h3 className="font-heading text-lg font-bold text-text-primary">
                      {isBn && SERVICES_BN[service.slug]
                        ? SERVICES_BN[service.slug].title
                        : service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {isBn && SERVICES_BN[service.slug]
                        ? SERVICES_BN[service.slug].summary
                        : service.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary transition-colors hover:text-neon-highlight"
                  >
                    {t(UI_TEXT.learnMore, lang)}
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
