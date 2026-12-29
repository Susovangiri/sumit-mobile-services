import { Reveal } from "@/components/animations/Reveal";

const BRANDS = ["Apple", "Samsung", "OnePlus", "Xiaomi", "Realme"];

export function SupportedBrands() {
  return (
    <section className="border-y border-[rgba(0,255,170,0.2)] bg-bg-primary py-12">
      <div className="container-shell">
        <Reveal>
          <p className="text-center text-xs font-semibold tracking-widest text-text-secondary uppercase">
            Devices We Commonly Service
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            {BRANDS.map((brand) => (
              <span
                key={brand}
                className="rounded-xl border border-[rgba(0,255,170,0.25)] bg-bg-card px-6 py-3 font-heading text-base font-bold tracking-tight text-text-primary shadow-sm sm:text-lg"
              >
                {brand}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
