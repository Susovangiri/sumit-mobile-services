import {
  BatteryCharging,
  Camera,
  Cpu,
  PlugZap,
  Smartphone,
  Volume2,
} from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";

const PREVIEW_SERVICES = [
  {
    title: "Mobile Screen Replacement",
    description:
      "Precision front glass and display replacement for cracked, unresponsive, or blacked-out smartphone screens.",
    href: "#contact",
    icon: Smartphone,
  },
  {
    title: "Battery Replacement",
    description:
      "Restore reliable battery life and resolve rapid drain, overheating, or unexpected shutdowns.",
    href: "#contact",
    icon: BatteryCharging,
  },
  {
    title: "Charging Port Repair",
    description:
      "Fix loose USB-C or Lightning ports, slow charging, and cable connection issues.",
    href: "#contact",
    icon: PlugZap,
  },
  {
    title: "Camera Repair",
    description:
      "Clear blurry lenses, focus issues, or non-working front and rear smartphone cameras.",
    href: "#contact",
    icon: Camera,
  },
  {
    title: "Speaker & Microphone Repair",
    description:
      "Resolve muffled audio, earpiece distortion, or microphone issues during calls and recordings.",
    href: "#contact",
    icon: Volume2,
  },
  {
    title: "Software & Performance Issues",
    description:
      "Fix boot loops, OS crashes, update errors, and sluggish smartphone performance.",
    href: "#contact",
    icon: Cpu,
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20"
    >
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-widest text-blue-700 uppercase">
            Our Services
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold text-navy sm:text-4xl">
            Professional Smartphone Repair
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Comprehensive diagnostics and component-level care for everyday
            smartphone issues.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PREVIEW_SERVICES.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              href={service.href}
              icon={service.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
