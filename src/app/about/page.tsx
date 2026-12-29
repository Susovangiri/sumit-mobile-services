import type { Metadata } from "next";
import { ArrowRight, Clock, Cpu, MapPin, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BUSINESS_INFO.name} (${BUSINESS_INFO.aka}) in Shyambazar, Kolkata — mobile, motherboard, and laptop hardware repair.`,
};

const PILLARS = [
  {
    icon: Smartphone,
    title: "Mobile & Laptop Care",
    description:
      "We handle everyday smartphone repairs—screens, batteries, charging ports, and software—alongside laptop hardware service.",
  },
  {
    icon: Cpu,
    title: "Chip-Level Diagnostics",
    description:
      "Our bench supports water damage cleaning, power-rail testing, and motherboard micro-soldering.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "We inspect your device first and explain the issue and repair options clearly before starting work.",
  },
];

export default function AboutPage() {
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
            About Us
          </span>
          <h1 className="mt-2 text-4xl font-bold text-text-primary sm:text-5xl">
            {BUSINESS_INFO.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-accent-primary">
            Also known as {BUSINESS_INFO.aka}
          </p>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            Located in the heart of Shyambazar, Kolkata, {BUSINESS_INFO.name}{" "}
            provides practical, component-level repair solutions for smartphones
            and laptops.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-primary/15 text-neon-highlight">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-heading text-lg font-bold text-text-primary">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="glass-card mt-14 grid items-center gap-8 rounded-3xl p-8 lg:grid-cols-2">
          <div className="space-y-4 text-sm text-text-secondary">
            <h2 className="font-heading text-2xl font-bold text-text-primary">
              Visit Our Shyambazar Service Center
            </h2>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
              <span>{BUSINESS_INFO.address.full}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
              <div>
                <p>{BUSINESS_INFO.hours.weekdays}</p>
                <p>{BUSINESS_INFO.hours.sunday}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:justify-end">
            <ButtonLink href="/book-repair" variant="primary" size="lg">
              Book a Repair
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              external
              variant="outline"
              size="lg"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS_INFO.phones.primary}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
