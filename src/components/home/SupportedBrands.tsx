import Image from "next/image";

const BRAND_LOGOS = [
  { name: "Apple", src: "/images/logo/Apple_logo.png" },
  { name: "Samsung", src: "/images/logo/Samsung_logo.png" },
  { name: "OnePlus", src: "/images/logo/OnePlus_logo.png" },
  { name: "Xiaomi", src: "/images/logo/Xiaomi_logo.png" },
  { name: "Realme", src: "/images/logo/Realme_logo.png" },
];

export function SupportedBrands() {
  const track = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <section className="overflow-hidden border-y border-[rgba(45,73,59,0.18)] bg-bg-secondary py-10">
      <div className="container-shell mb-6">
        <p className="text-center text-xs font-semibold tracking-widest text-text-secondary uppercase">
          Devices We Commonly Service
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="animate-marquee-ltr items-center gap-8 sm:gap-12">
          {track.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex shrink-0 items-center justify-center"
            >
              <Image
                src={brand.src}
                alt={`${brand.name} logo`}
                width={240}
                height={96}
                className="h-20 w-auto object-contain sm:h-24"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
