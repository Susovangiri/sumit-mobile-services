"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { SERVICES } from "@/data/services";
import { formatWhatsAppUrl } from "@/lib/utils";
import type { BookingFormData } from "@/types";
import { useLanguage } from "@/context/LanguageContext";

const INITIAL_STATE: BookingFormData = {
  name: "",
  phone: "",
  deviceType: "Smartphone",
  brandModel: "",
  serviceSlug: SERVICES[0]?.slug ?? "",
  issueDescription: "",
  preferredTime: "Afternoon (12:00 PM – 4:00 PM)",
};

export function BookingForm() {
  const { isBn } = useLanguage();
  const [form, setForm] = useState<BookingFormData>(INITIAL_STATE);
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.brandModel.trim()) {
      setError("Please fill in your name, phone number, and device model.");
      return;
    }
    setError("");

    const selectedService =
      SERVICES.find((s) => s.slug === form.serviceSlug)?.title ??
      form.serviceSlug;

    const message = [
      "Hello Sumit Mobile Services, I would like to enquire about a repair:",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Device Type: ${form.deviceType}`,
      `Brand & Model: ${form.brandModel.trim()}`,
      `Service: ${selectedService}`,
      `Preferred Time: ${form.preferredTime}`,
      form.issueDescription.trim()
        ? `Issue: ${form.issueDescription.trim()}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(formatWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-[rgba(214,173,101,0.28)] bg-bg-primary/80 px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-neon-highlight focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8">
      <h2 className="font-heading text-2xl font-bold text-text-primary">
        {isBn
          ? "হোয়াটসঅ্যাপে রিপেয়ার এনকোয়ারি পাঠান"
          : "Send Repair Enquiry via WhatsApp"}
      </h2>
      <p className="mt-1.5 text-sm text-text-secondary">
        {isBn
          ? "আমাদের শ্যামবাজার বেঞ্চে সরাসরি হোয়াটসঅ্যাপ এনকোয়ারি পাঠাতে নিচে আপনার ডিভাইসের বিবরণ লিখুন।"
          : "Fill in your device details below to open a pre-filled WhatsApp enquiry with our Shyambazar bench."}
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-red-400/40 bg-red-950/50 px-4 py-2.5 text-sm text-red-200">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-name"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            {isBn ? "আপনার নাম *" : "Your Name *"}
          </label>
          <input
            id="booking-name"
            type="text"
            required
            placeholder={isBn ? "যেমন: রাহুল সেন" : "e.g. Rahul Sen"}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            {isBn ? "ফোন নম্বর *" : "Phone Number *"}
          </label>
          <input
            id="booking-phone"
            type="tel"
            required
            placeholder={
              isBn ? "যেমন: +91 98XXX XXXXX" : "e.g. +91 98XXX XXXXX"
            }
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="booking-device-type"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            {isBn ? "ডিভাইসের ধরন" : "Device Type"}
          </label>
          <select
            id="booking-device-type"
            value={form.deviceType}
            onChange={(e) => setForm({ ...form, deviceType: e.target.value })}
            className={inputClass}
          >
            <option value="Smartphone">Smartphone</option>
            <option value="Laptop">Laptop</option>
            <option value="Tablet">Tablet</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-model"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            Brand &amp; Model *
          </label>
          <input
            id="booking-model"
            type="text"
            required
            placeholder="e.g. iPhone 15 / Samsung S23"
            value={form.brandModel}
            onChange={(e) => setForm({ ...form, brandModel: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor="booking-service"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            {isBn ? "কোন সার্ভিস প্রয়োজন" : "Service Needed"}
          </label>
          <select
            id="booking-service"
            value={form.serviceSlug}
            onChange={(e) => setForm({ ...form, serviceSlug: e.target.value })}
            className={inputClass}
          >
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="booking-time"
            className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
          >
            {isBn ? "আসার পছন্দের সময়" : "Preferred Visit Time"}
          </label>
          <select
            id="booking-time"
            value={form.preferredTime}
            onChange={(e) =>
              setForm({ ...form, preferredTime: e.target.value })
            }
            className={inputClass}
          >
            <option value="Morning (11:00 AM – 12:00 PM)">
              Morning (11:00 AM – 12:00 PM)
            </option>
            <option value="Afternoon (12:00 PM – 4:00 PM)">
              Afternoon (12:00 PM – 4:00 PM)
            </option>
            <option value="Evening (4:00 PM – 8:00 PM)">
              Evening (4:00 PM – 8:00 PM)
            </option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="booking-issue"
          className="block text-xs font-semibold tracking-wide text-text-secondary uppercase"
        >
          Issue Description
        </label>
        <textarea
          id="booking-issue"
          rows={3}
          placeholder="Briefly describe the problem (e.g. cracked screen, green line, not charging)..."
          value={form.issueDescription}
          onChange={(e) =>
            setForm({ ...form, issueDescription: e.target.value })
          }
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D6AD65] to-[#F5D58A] px-6 py-3.5 text-sm font-semibold text-[#06182A] shadow-md shadow-[#D6AD65]/25 transition-all hover:brightness-105 sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" />
        {isBn ? "হোয়াটসঅ্যাপে এনকোয়ারি পাঠান" : "Send Enquiry on WhatsApp"}
      </button>
    </form>
  );
}
