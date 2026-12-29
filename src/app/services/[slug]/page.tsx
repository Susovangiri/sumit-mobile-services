import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { ServiceIcon } from "@/components/shared/ServiceIcon";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: `${service.summary} Available at ${BUSINESS_INFO.name}, Shyambazar, Kolkata.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="bg-bg-primary py-14 sm:py-20">
      <div className="container-shell">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-neon-highlight"
        >
          <ArrowLeft className="h-4 w-4" />
          All Repair Services
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(214,173,101,0.28)] bg-bg-card text-neon-highlight">
              <ServiceIcon name={service.iconName} className="h-7 w-7" />
            </div>

            <h1 className="mt-5 text-3xl font-bold text-text-primary sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              {service.description}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-lg font-bold text-text-primary">
                  Common Symptoms
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  {service.symptoms.map((symptom) => (
                    <li key={symptom} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary" />
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-heading text-lg font-bold text-text-primary">
                  Our Repair Process
                </h2>
                <ol className="mt-4 space-y-2.5 text-sm text-text-secondary">
                  {service.processSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-heading font-bold text-neon-highlight">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <aside className="glass-card flex h-fit flex-col justify-between rounded-3xl p-7">
            <div>
              <h2 className="font-heading text-xl font-bold text-text-primary">
                Supported Devices
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                {service.supportedDevices.map((device) => (
                  <li key={device} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-accent-primary" />
                    {device}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[rgba(214,173,101,0.2)] pt-6">
                <p className="text-sm text-text-secondary">
                  Visit us at {BUSINESS_INFO.address.line1},{" "}
                  {BUSINESS_INFO.address.landmark}.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href="/book-repair" variant="primary" size="lg">
                Book This Repair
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
          </aside>
        </div>
      </div>
    </section>
  );
}
