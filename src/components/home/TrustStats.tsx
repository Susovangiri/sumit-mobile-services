import { MapPin, MessageSquare, Smartphone, Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const STATS = [
  {
    icon: Star,
    value: "4.6 Google Rating",
    label: "Verify before publishing",
  },
  {
    icon: MessageSquare,
    value: "1,000+ Reviews",
    label: "Verify before publishing",
  },
  {
    icon: MapPin,
    value: "Shyambazar, Kolkata",
    label: "Near Metro Gate No. 2",
  },
  {
    icon: Smartphone,
    value: "Mobile & Laptop Repair",
    label: "Hardware & chip-level",
  },
];

export function TrustStats() {
  return (
    <section className="border-y border-[rgba(0,255,170,0.2)] bg-bg-secondary py-10">
      <div className="container-shell">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.value} delay={idx * 0.05}>
                <div className="glass-card flex items-center gap-4 rounded-2xl p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-primary/15 text-neon-highlight">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-text-primary">
                      {item.value}
                    </p>
                    <p className="text-xs text-text-secondary">{item.label}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
