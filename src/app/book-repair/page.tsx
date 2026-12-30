import type { Metadata } from "next";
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
    <section className="bg-bg-primary pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-widest text-neon-highlight uppercase">
            Repair Enquiry
          </span>
          <h1 className="mt-2 text-4xl font-bold text-text-primary sm:text-5xl">
            Book a Repair
          </h1>
          <p className="mt-4 text-base text-text-secondary">
            Share your device model and issue, or walk in directly during our
            Shyambazar shop hours.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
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
  );
}
