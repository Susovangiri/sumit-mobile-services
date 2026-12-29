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
    <header className="sticky top-0 z-50 border-b border-[rgba(0,255,170,0.25)] bg-bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/#hero"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-highlight"
        >
          <Image
            src="/images/logo/Sumit Mobile Green Wave Logo.png"
            alt="Sumit Mobile Services"
            width={280}
            height={72}
            priority
            className="h-14 w-auto origin-left -translate-x-10 translate-y-3 scale-[2.5] object-contain brightness-125 contrast-110 sm:-translate-x-14 sm:scale-[3.0]"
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
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent-primary/15 text-neon-highlight"
                    : "text-text-secondary hover:bg-bg-card/70 hover:text-text-primary",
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
            className="rounded-xl bg-accent-primary px-4 py-2 text-sm font-semibold text-bg-primary shadow-sm shadow-accent-primary/25 transition-colors hover:bg-neon-highlight"
          >
            Book Repair
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-xl border border-[rgba(0,255,170,0.25)] p-2 text-text-primary hover:bg-bg-card lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[rgba(0,255,170,0.25)] bg-bg-secondary px-4 py-4 lg:hidden">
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
                    "rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent-primary/15 text-neon-highlight"
                      : "text-text-secondary hover:bg-bg-card hover:text-text-primary",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[rgba(0,255,170,0.25)] pt-4">
            <a
              href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
              className="flex items-center justify-center gap-2 rounded-xl border border-[rgba(0,255,170,0.25)] py-2.5 text-sm font-semibold text-text-primary"
            >
              <Phone className="h-4 w-4 text-accent-primary" />
              Call {BUSINESS_INFO.phones.primary}
            </a>
            <Link
              href="/book-repair"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-xl bg-accent-primary py-2.5 text-sm font-semibold text-bg-primary"
            >
              Book Repair
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
