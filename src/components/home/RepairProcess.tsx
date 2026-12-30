import { Reveal } from "@/components/animations/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Contact Us",
    video: "/images/workflow/Contact Us.mp4",
    description:
      "Call us, message on WhatsApp, or visit our Shyambazar shop with your device.",
  },
  {
    step: "02",
    title: "Device Inspection",
    video: "/images/workflow/Device Inspection.mp4",
    description:
      "Our technician inspects the hardware, display, battery, or logic board.",
  },
  {
    step: "03",
    title: "Repair Estimate",
    video: "/images/workflow/Repair Estimate.mp4",
    description:
      "We explain the diagnosis and share the repair options before any work begins.",
  },
  {
    step: "04",
    title: "Repair & Collection",
    video: "/images/workflow/Repair & Collection.mp4",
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06}>
              <div className="glass-card relative flex h-full flex-col overflow-hidden rounded-2xl">
                <div className="relative h-64 w-full overflow-hidden bg-bg-primary sm:h-72">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover object-top"
                  >
                    <source src={item.video} type="video/mp4" />
                  </video>
                </div>
                <div className="p-6">
                  <span className="font-heading text-3xl font-bold text-accent-primary/45">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
