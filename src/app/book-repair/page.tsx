import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Repair",
  description: `Send a mobile or laptop repair enquiry to ${BUSINESS_INFO.name} in Shyambazar, Kolkata via WhatsApp.`,
};

export default function BookRepairPage() {
  return (
    <div className="bg-bg-primary">
      <section className="relative flex flex-col overflow-hidden bg-bg-primary pt-8 pb-12 md:-mt-20 md:min-h-[720px] md:flex-row md:items-center md:pt-32 md:pb-24 lg:min-h-[820px]">
        {/* Desktop Full-Bleed Background */}
        <Image
          src="/images/hero/Repair Hero.png"
          alt="Book a Repair at Sumit Mobile Services"
          fill
          priority
          unoptimized
          className="hidden object-cover object-center brightness-110 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F3EADB]/85 via-[#F3EADB]/25 via-45% to-transparent md:block"
        />

        <div className="container-shell relative z-10">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Book Your Device{" "}
              <span className="text-[#2D493B]">Repair Today.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Share your smartphone or laptop model and issue, or walk in
              directly during our Shyambazar shop hours for a clear bench
              inspection.
            </p>

            {/* Mobile-only Full Image */}
            <div className="relative my-6 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.16)] md:hidden">
              <Image
                src="/images/hero/Repair Hero.png"
                alt="Book a Repair at Sumit Mobile Services"
                width={800}
                height={500}
                priority
                unoptimized
                className="h-auto w-full object-contain brightness-110"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3.5 md:mt-7">
              <a
                href="#booking-form"
                className="inline-flex items-center justify-center rounded-xl bg-[#2D493B] px-6 py-3.5 text-sm font-semibold text-[#F3EADB] shadow-md shadow-[#2D493B]/20 transition-opacity hover:opacity-90"
              >
                Book a Repair
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-[rgba(45,73,59,0.3)] bg-[#FFFFFF]/90 px-6 py-3.5 text-sm font-semibold text-text-primary transition-colors hover:border-[#2D493B] hover:bg-[#FFFFFF]"
              >
                Explore Services
              </a>
            </div>

            <div className="mt-8 grid max-w-xl gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-[rgba(45,73,59,0.16)] bg-[#FFFFFF]/90 p-4 shadow-sm backdrop-blur-md">
                <p className="font-heading text-lg font-bold text-text-primary">
                  Shyambazar
                </p>
                <p className="text-xs font-semibold text-[#2D493B]">
                  Near Metro Gate No. 2
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(45,73,59,0.16)] bg-[#FFFFFF]/90 p-4 shadow-sm backdrop-blur-md">
                <p className="font-heading text-lg font-bold text-text-primary">
                  Mon – Sat
                </p>
                <p className="text-xs font-semibold text-[#2D493B]">
                  11:00 AM – 8:00 PM
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(45,73,59,0.16)] bg-[#FFFFFF]/90 p-4 shadow-sm backdrop-blur-md">
                <p className="font-heading text-lg font-bold text-text-primary">
                  WhatsApp
                </p>
                <p className="text-xs font-semibold text-[#2D493B]">
                  Quick Enquiry
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="booking-form" className="scroll-mt-24 py-14 sm:py-16">
        <div className="container-shell">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            <aside className="glass-card flex h-fit flex-col gap-6 rounded-3xl p-7 text-sm text-text-secondary">
              <h2 className="font-heading text-xl font-bold text-text-primary">
                Shop Details
              </h2>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                <div>
                  <p className="font-semibold text-text-primary">Address</p>
                  <p className="mt-0.5">{BUSINESS_INFO.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                <div>
                  <p className="font-semibold text-text-primary">Hours</p>
                  <p className="mt-0.5">{BUSINESS_INFO.hours.weekdays}</p>
                  <p>{BUSINESS_INFO.hours.sunday}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-primary" />
                <div>
                  <p className="font-semibold text-text-primary">Call Us</p>
                  <div className="mt-0.5 flex flex-col gap-1">
                    <a
                      href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                      className="font-medium text-text-primary hover:text-neon-highlight"
                    >
                      {BUSINESS_INFO.phones.primary}
                    </a>
                    <a
                      href={formatPhoneHref(BUSINESS_INFO.phones.secondary)}
                      className="font-medium text-text-primary hover:text-neon-highlight"
                    >
                      {BUSINESS_INFO.phones.secondary}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
