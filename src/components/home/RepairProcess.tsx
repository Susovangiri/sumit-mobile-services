import { Reveal } from "@/components/animations/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Contact Us",
    description:
      "Call us, message on WhatsApp, or visit our Shyambazar shop with your device.",
  },
  {
    step: "02",
    title: "Device Inspection",
    description:
      "Our technician inspects the hardware, display, battery, or logic board.",
  },
  {
    step: "03",
    title: "Repair Estimate",
    description:
      "We explain the diagnosis and share the repair options before any work begins.",
  },
  {
    step: "04",
    title: "Repair & Collection",
    description:
      "Your device is repaired, tested for stability, and handed back to you.",
  },
];

export function RepairProcess() {
  return (
    <section className="bg-bg-secondary py-16 sm:py-20">
      <div className="container-shell">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
              Simple Workflow
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              How Our Repair Process Works
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <div className="glass-card relative h-full rounded-2xl p-6">
                <span className="font-heading text-3xl font-bold text-accent-primary/45">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
