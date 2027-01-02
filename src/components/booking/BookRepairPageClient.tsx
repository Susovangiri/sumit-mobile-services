"use client";

import Image from "next/image";
import { Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import { formatPhoneHref } from "@/lib/utils";
import { BookingForm } from "@/components/booking/BookingForm";
import { useLanguage } from "@/context/LanguageContext";
import { UI_TEXT, t } from "@/data/translations";

export function BookRepairPageClient() {
  const { lang, isBn } = useLanguage();

  return (
    <div className="bg-bg-primary">
      <section className="relative flex flex-col overflow-hidden bg-bg-primary pt-8 pb-12 md:-mt-16 md:min-h-[100svh] md:flex-row md:items-center md:pt-24 md:pb-16">
        {/* Desktop Full-Bleed Background */}
        <Image
          src="/images/hero/repair-hero.png"
          alt="Book a Repair at Sumit Mobile Private Limited"
          fill
          priority
          loading="eager"
          unoptimized
          className="hidden object-cover object-center brightness-110 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F3EADB]/60 via-[#F3EADB]/15 via-45% to-transparent md:block"
        />

        <div className="container-shell relative z-10">
          <div className="max-w-2xl text-left">
            <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {isBn ? (
                <>
                  আজই আপনার ডিভাইস{" "}
                  <span className="text-[#2D493B]">রিপেয়ার বুক করুন।</span>
                </>
              ) : (
                <>
                  Book Your Device{" "}
                  <span className="text-[#2D493B]">Repair Today.</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {isBn
                ? "আপনার স্মার্টফোন বা ল্যাপটপের মডেল ও সমস্যা জানান, অথবা আমাদের শ্যামবাজারের দোকানে সরাসরি এসে বেঞ্চ পরীক্ষা করান।"
                : "Share your smartphone or laptop model and issue, or walk in directly during our Shyambazar shop hours for a clear bench inspection."}
            </p>

            {/* Mobile-only Full Image */}
            <div className="relative my-6 overflow-hidden rounded-2xl border border-[rgba(45,73,59,0.16)] md:hidden">
              <Image
                src="/images/hero/repair-hero.png"
                alt="Book a Repair at Sumit Mobile Private Limited"
                width={800}
                height={600}
                priority
                loading="eager"
                unoptimized
                className="h-auto w-full object-contain brightness-110"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#booking-form"
                className="inline-flex items-center justify-center rounded-xl bg-[#2D493B] px-6 py-3.5 text-base font-semibold text-[#F3EADB] shadow-sm transition-opacity hover:opacity-90"
              >
                {t(UI_TEXT.bookARepair, lang)}
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center rounded-xl border border-[rgba(45,73,59,0.25)] bg-bg-card/85 px-6 py-3.5 text-base font-medium text-text-primary transition-colors hover:border-[#2D493B] hover:bg-bg-card"
              >
                {t(UI_TEXT.exploreServices, lang)}
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-[rgba(45,73,59,0.18)] bg-bg-card/85 p-4 backdrop-blur-md">
                <MapPin className="h-5 w-5 text-[#2D493B]" />
                <p className="mt-2 font-heading text-sm font-bold text-text-primary">
                  {isBn ? "শ্যামবাজার" : "Shyambazar"}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {isBn ? "মেট্রো গেট নং ২-এর কাছে" : "Near Metro Gate No. 2"}
                </p>
              </div>
              <div className="rounded-2xl border border-[rgba(45,73,59,0.18)] bg-bg-card/85 p-4 backdrop-blur-md">
                <Clock className="h-5 w-5 text-[#2D493B]" />
                <p className="mt-2 font-heading text-sm font-bold text-text-primary">
                  {isBn ? "সোম – শনি" : "Mon – Sat"}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {isBn ? "সকাল ১১:০০ – রাত ৮:০০" : "11:00 AM – 8:00 PM"}
                </p>
              </div>
              <a
                href={formatPhoneHref(BUSINESS_INFO.phones.primary)}
                className="rounded-2xl border border-[rgba(45,73,59,0.18)] bg-bg-card/85 p-4 backdrop-blur-md transition-colors hover:border-[#2D493B]"
              >
                <Phone className="h-5 w-5 text-[#2D493B]" />
                <p className="mt-2 font-heading text-sm font-bold text-text-primary">
                  {isBn ? "কল করুন" : "Call Us"}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {BUSINESS_INFO.phones.primary}
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="booking-form" className="scroll-mt-16 pt-6 pb-16 sm:pt-8 sm:pb-20">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-text-primary sm:text-4xl">
              {isBn
                ? "আপনার ডিভাইসের সমস্যা জানান"
                : "Tell Us About Your Device"}
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              {isBn
                ? "নিচের ফর্মটি পূরণ করে সরাসরি হোয়াটসঅ্যাপে আপনার রিপেয়ার এনকোয়ারি পাঠান।"
                : "Fill in the details below to send your repair enquiry directly via WhatsApp."}
            </p>
          </div>
          <div className="mt-10 w-full">
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  );
}
