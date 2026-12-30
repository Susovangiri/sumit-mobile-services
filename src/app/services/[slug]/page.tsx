import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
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

async function ServiceDetailContent({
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
    <section className="scroll-mt-24 bg-bg-primary pt-12 pb-16 sm:pt-14 sm:pb-20">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative h-72 w-full overflow-hidden rounded-3xl border border-[rgba(45,73,59,0.2)] bg-bg-secondary sm:h-96">
              <Image
                src={service.image}
                alt={service.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                quality={95}
                className="object-cover"
              />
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

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className="bg-bg-primary py-14 sm:py-20">
          <div className="container-shell">
            <div className="h-64 animate-pulse rounded-3xl bg-bg-secondary" />
          </div>
        </section>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
