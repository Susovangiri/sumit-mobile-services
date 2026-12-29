import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react";

const TRUST_INDICATORS = [
  { icon: Wrench, label: "Expert Technicians" },
  { icon: ShieldCheck, label: "Quality Components" },
  { icon: CheckCircle2, label: "Reliable Service" },
];

export function HeroContent() {
  return (
    <div className="flex flex-col items-start">
      <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold tracking-widest text-blue-700 uppercase">
        PREMIUM MOBILE REPAIR SERVICE
      </span>

      <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
        Your Smartphone Deserves Expert Care.
      </h1>

      <p className="mt-3 font-heading text-lg font-semibold text-blue-700 sm:text-xl">
        Expert Repairs. Trusted Service.
      </p>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
        From cracked screens to battery replacement, we provide reliable
        smartphone repair services with expert technicians, quality components,
        and professional care.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3.5">
        <Link
          href="#services"
          className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3.5 text-sm font-semibold text-pure-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Book a Repair
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="#services"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-pure-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          Explore Our Services
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-6">
        {TRUST_INDICATORS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-2 text-sm font-medium text-slate-700"
            >
              <Icon className="h-4 w-4 text-blue-600" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
