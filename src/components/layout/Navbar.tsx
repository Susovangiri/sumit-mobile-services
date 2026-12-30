"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/data/business";
import { cn, formatPhoneHref } from "@/lib/utils";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 px-4 pt-1 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-[rgba(45,73,59,0.2)] bg-[#F3EADB]/90 px-4 shadow-lg shadow-[#0B2219]/10 backdrop-blur-md sm:h-16 sm:px-6">
        <Link
          href="/#hero"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-highlight"
        >
          <Image
            src="/images/logo/Sumit Mobile Green Wave Logo.png"
            alt="Sumit Mobile Services"
            width={180}
            height={44}
            priority
            className="h-9 w-auto max-w-[160px] object-contain brightness-110 contrast-110 sm:h-10 sm:max-w-[190px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[#2D493B]/12 text-[#0B2219]"
                    : "text-[#0B2219]/80 hover:bg-[#2D493B]/10 hover:text-[#0B2219]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/book-repair"
            className="rounded-full bg-[#2D493B] px-5 py-2 text-sm font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
          >
            Book Repair
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-full border border-[rgba(45,73,59,0.25)] p-2 text-[#0B2219] hover:bg-[#2D493B]/10 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl border border-[rgba(45,73,59,0.2)] bg-[#F3EADB]/95 p-4 shadow-xl backdrop-blur-md lg:hidden">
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
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    active
                      ? "bg-[#2D493B]/15 text-[#0B2219]"
                      : "text-[#0B2219]/80 hover:bg-[#2D493B]/10 hover:text-[#0B2219]"
                  )}
                >
                  {link.label}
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
              Book Repair
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
