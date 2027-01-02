"use client";

import { startTransition, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { cn, formatPhoneHref } from "@/lib/utils";
import RubberSegment from "@/components/ui/RubberSegment";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_LABELS, UI_TEXT, t } from "@/data/translations";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent =
    (pathname === "/" || pathname === "/services") && !scrolled && !mobileOpen;

  const activeNavValue =
    NAV_LINKS.find((link) =>
      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href),
    )?.href ?? "/";

  const handleHomeClick = () => {
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        isTransparent
          ? "border-transparent bg-transparent hover:border-[rgba(45,73,59,0.18)] hover:bg-[#F3EADB]/95 hover:backdrop-blur-md"
          : "border-[rgba(45,73,59,0.18)] bg-[#F3EADB]/95 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={handleHomeClick}
          className="flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-highlight"
        >
          <Image
            src="/images/logo/Sumit Mobile Green Wi-Fi Logo.png"
            alt="Sumit Mobile Private Limited"
            width={260}
            height={56}
            priority
            className="h-9 w-auto max-w-[140px] object-contain brightness-110 contrast-110 sm:h-11 sm:max-w-[200px] lg:h-12 lg:max-w-[240px]"
          />
          <span className="-mt-2.5 flex w-full justify-center gap-2.5 text-[9px] font-bold tracking-wider text-[#2D493B] uppercase sm:text-[10.5px] lg:text-[11px]">
            <span>PRIVATE</span>
            <span>LIMITED</span>
          </span>
        </Link>

        <nav className="hidden items-center lg:flex" aria-label="Main">
          <RubberSegment
            items={NAV_LINKS.map((link) => ({
              value: link.href,
              label: NAV_LABELS[link.href]
                ? t(NAV_LABELS[link.href], lang)
                : link.label,
            }))}
            value={activeNavValue}
            onChange={(val) => {
              if (val === "/" && pathname === "/") {
                window.scrollTo({ top: 0, behavior: "auto" });
              } else {
                startTransition(() => {
                  router.push(val);
                });
              }
            }}
            trackColor="#2D493B"
            thumbColor="#F3EADB"
            textColor="#F3EADB"
            activeTextColor="#0B2219"
            size="md"
            radius={999}
            inset={4}
            equalSlots={false}
            aria-label="Main navigation"
          />
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center gap-1 rounded-full border border-[rgba(45,73,59,0.22)] bg-[#2D493B]/10 p-1"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 sm:py-1.5",
                lang === "en"
                  ? "bg-[#2D493B] text-[#F3EADB] shadow-xs"
                  : "text-[#0B2219] hover:bg-[#2D493B]/10",
              )}
            >
              <span>English</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-all sm:px-3 sm:py-1.5",
                lang === "bn"
                  ? "bg-[#2D493B] text-[#F3EADB] shadow-xs"
                  : "text-[#0B2219] hover:bg-[#2D493B]/10",
              )}
            >
              <span>বাংলা</span>
            </button>
          </div>

          <span className="hidden lg:inline-flex">
            <span className="conic-beam-wrap">
              <Link
                href="/book-repair"
                className="btn-3d-bevel rounded-full px-5 py-2 text-sm font-semibold text-[#F3EADB]"
              >
                {t(UI_TEXT.bookRepair, lang)}
              </Link>
            </span>
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex items-center justify-center rounded-full border border-[rgba(45,73,59,0.25)] p-2 text-[#0B2219] hover:bg-[#2D493B]/10 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-50 flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto bg-[#FFFFFF] p-6 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={
                    link.href === "/"
                      ? handleHomeClick
                      : () => setMobileOpen(false)
                  }
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#2D493B]/15 text-[#0B2219]"
                      : "text-[#0B2219]/80 hover:bg-[#2D493B]/10 hover:text-[#0B2219]",
                  )}
                >
                  {NAV_LABELS[link.href]
                    ? t(NAV_LABELS[link.href], lang)
                    : link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[rgba(45,73,59,0.18)] pt-4">
            <a
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              className="flex items-center justify-center gap-2 rounded-full border border-[rgba(45,73,59,0.25)] py-2.5 text-sm font-semibold text-[#0B2219]"
            >
              <Phone className="h-4 w-4 text-[#2D493B]" />
              Call {BUSINESS_INFO.phones.primary}
            </a>
            <Link
              href="/book-repair"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full bg-[#2D493B] py-2.5 text-sm font-semibold text-[#F3EADB]"
            >
              {t(UI_TEXT.bookRepair, lang)}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
