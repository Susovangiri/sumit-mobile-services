import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";

const HIGHLIGHTS = [
  "Display & front glass assembly alignment",
  "Logic board, power IC & micro-soldering",
  "Safe battery & charging sub-board service",
];

export function Showcase3DSection() {
  return (
    <section className="bg-bg-primary py-16 sm:py-20">
      <div className="container-shell">
        <div className="glass-card grid items-center gap-10 rounded-3xl p-6 sm:p-10 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
              Component-Level Precision
            </span>
            <h2 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
              Inside Every Repair
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">
              Modern smartphones and laptops pack delicate display flex cables,
              multi-layer logic boards, and high-density batteries. We inspect
              each layer carefully before recommending a repair.
            </p>
            <ul className="mt-6 space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-text-primary"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="flex items-center justify-center">
            <div className="overflow-hidden rounded-3xl border border-[rgba(0,255,170,0.25)] bg-bg-primary/70 p-2 shadow-xl shadow-accent-primary/15">
              <Image
                src="/images/services/Motherboard & Chip-Level Repair.png"
                alt="Component-level smartphone repair at Sumit Mobile Services"
                width={480}
                height={480}
                className="h-auto w-full max-w-[380px] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
