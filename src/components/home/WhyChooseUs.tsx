import { Cpu, Layers, MapPin, SearchCheck } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const REASONS = [
  {
    icon: Layers,
    title: "Mobile & Laptop Repair Solutions",
    description:
      "Dedicated repair support for both everyday smartphones and laptops from a single service center.",
  },
  {
    icon: Cpu,
    title: "Multiple Repair Categories",
    description:
      "From screen and battery replacements to water damage and chip-level motherboard diagnostics.",
  },
  {
    icon: SearchCheck,
    title: "Clear Device Diagnostics",
    description:
      "We inspect your device at the bench and explain the fault and repair options before proceeding.",
  },
  {
    icon: MapPin,
    title: "Convenient Shyambazar Location",
    description:
      "Easily reachable near Shyambazar Metro Gate No. 2 and Shyambazar 5 Point Crossing.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
              Why Choose Us
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              Practical, Transparent Device Care
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={idx * 0.05}>
                <div className="glass-card h-full rounded-2xl p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-bg-primary text-neon-highlight">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-text-primary">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
