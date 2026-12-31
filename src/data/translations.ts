import type { Language } from "@/context/LanguageContext";

export const NAV_LABELS: Record<string, { en: string; bn: string }> = {
  "/": { en: "Home", bn: "হোম" },
  "/services": { en: "Services", bn: "সার্ভিস" },
  "/about": { en: "About", bn: "আমাদের সম্পর্কে" },
  "/book-repair": { en: "Book Repair", bn: "বুক রিপেয়ার" },
  "/reviews": { en: "Reviews", bn: "রিভিউ" },
  "/faq": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "/contact": { en: "Contact", bn: "যোগাযোগ" },
};

export const UI_TEXT = {
  bookRepair: { en: "Book Repair", bn: "বুক রিপেয়ার" },
  bookARepair: { en: "Book a Repair", bn: "রিপেয়ার বুক করুন" },
  exploreServices: { en: "Explore Services", bn: "সার্ভিস দেখুন" },
  callNow: { en: "Call Now", bn: "কল করুন" },
  whatsapp: { en: "WhatsApp", bn: "হোয়াটসঅ্যাপ" },
  directions: { en: "Get Directions", bn: "দোকানের ম্যাপ" },
  learnMore: { en: "Learn More", bn: "বিস্তারিত" },
  backToServices: { en: "Back to Services", bn: "সব সার্ভিস" },
  weekdaysHours: {
    en: "Monday – Saturday: 11:00 AM – 8:00 PM",
    bn: "সোম – শনি: সকাল ১১:০০ – রাত ৮:০০",
  },
  sundayHours: {
    en: "Sunday: 12:00 PM – 5:00 PM",
    bn: "রবিবার: দুপুর ১২:০০ – বিকাল ৫:০০",
  },
  heroTitle1: { en: "Your Device,", bn: "আপনার ডিভাইস," },
  heroTitle2: { en: "Our Expertise.", bn: "আমাদের দক্ষতা।" },
  trustStats: [
    {
      enValue: "4.6 Google Rating",
      bnValue: "৪.৬ গুগল রেটিং",
      enLabel: "Verify before publishing",
      bnLabel: "ভেরিফাইড কাস্টমার রেটিং",
    },
    {
      enValue: "1,000+ Reviews",
      bnValue: "১,০০০+ রিভিউ",
      enLabel: "Verify before publishing",
      bnLabel: "সন্তুষ্ট গ্রাহক মতামত",
    },
    {
      enValue: "Shyambazar, Kolkata",
      bnValue: "শ্যামবাজার, কলকাতা",
      enLabel: "Near Metro Gate No. 2",
      bnLabel: "মেট্রো গেট নং ২-এর কাছে",
    },
    {
      enValue: "Mobile & Laptop Repair",
      bnValue: "মোবাইল ও ল্যাপটপ রিপেয়ার",
      enLabel: "Hardware & chip-level",
      bnLabel: "হার্ডওয়্যার ও চিপ-লেভেল",
    },
  ],
  servicesSection: {
    eyebrow: { en: "Our Expertise", bn: "আমাদের দক্ষতা" },
    title: { en: "Repair Services", bn: "রিপেয়ার সার্ভিসসমূহ" },
    subtitle: {
      en: "Complete smartphone, motherboard, and laptop hardware repair solutions under one roof in Shyambazar.",
      bn: "শ্যামবাজারে একই ছাদের নিচে সম্পূর্ণ স্মার্টফোন, মাদারবোর্ড এবং ল্যাপটপ হার্ডওয়্যার রিপেয়ার সমাধান।",
    },
  },
  brandsSection: {
    eyebrow: { en: "Devices We Commonly Service", bn: "যে ব্র্যান্ডগুলো আমরা রিপেয়ার করি" },
  },
  processSection: {
    eyebrow: { en: "Simple Workflow", bn: "সহজ ও স্বচ্ছ প্রক্রিয়া" },
    title: {
      en: "How Our Repair Process Works",
      bn: "আমাদের রিপেয়ার প্রক্রিয়া যেভাবে কাজ করে",
    },
    steps: [
      {
        enTitle: "Contact Us",
        bnTitle: "যোগাযোগ করুন",
        enDesc:
          "Call us, message on WhatsApp, or visit our Shyambazar shop with your device.",
        bnDesc:
          "আপনার ডিভাইস নিয়ে কল করুন, হোয়াটসঅ্যাপে মেসেজ করুন অথবা সরাসরি আমাদের শ্যামবাজারের দোকানে আসুন।",
      },
      {
        enTitle: "Device Inspection",
        bnTitle: "ডিভাইস পরীক্ষা",
        enDesc:
          "Our technician inspects the hardware, display, battery, or logic board.",
        bnDesc:
          "আমাদের টেকনিশিয়ান হার্ডওয়্যার, ডিসপ্লে, ব্যাটারি বা লজিক বোর্ড পরীক্ষা করেন।",
      },
      {
        enTitle: "Repair Estimate",
        bnTitle: "রিপেয়ার খরচ",
        enDesc:
          "We explain the diagnosis and share the repair options before any work begins.",
        bnDesc:
          "কাজ শুরু করার আগেই আমরা সমস্যা বুঝিয়ে বলি এবং রিপেয়ারের খরচ জানিয়ে দিই।",
      },
      {
        enTitle: "Repair & Collection",
        bnTitle: "রিপেয়ার ও ডেলিভারি",
        enDesc:
          "Your device is repaired, tested for stability, and handed back to you.",
        bnDesc:
          "আপনার ডিভাইস রিপেয়ার ও সম্পূর্ণ পরীক্ষা করে আপনার হাতে তুলে দেওয়া হয়।",
      },
    ],
  },
  finalCta: {
    title: {
      en: "Need a Reliable Mobile or Laptop Repair in Shyambazar?",
      bn: "শ্যামবাজারে নির্ভরযোগ্য মোবাইল বা ল্যাপটপ রিপেয়ার প্রয়োজন?",
    },
    subtitle: {
      en: "Send your device details on WhatsApp or call us directly to discuss your repair.",
      bn: "হোয়াটসঅ্যাপে আপনার ডিভাইসের বিবরণ পাঠান অথবা সরাসরি কল করে রিপেয়ার সম্পর্কে কথা বলুন।",
    },
  },
  footer: {
    quickLinks: { en: "Quick Links", bn: "দ্রুত লিঙ্ক" },
  },
} as const;

export function t(obj: { en: string; bn: string }, lang: Language): string {
  return lang === "bn" ? obj.bn : obj.en;
}

export const SERVICES_BN: Record<
  string,
  { title: string; shortTitle: string; summary: string }
> = {
  "mobile-screen-and-glass-replacement": {
    title: "মোবাইল স্ক্রিন ও গ্লাস প্রতিস্থাপন",
    shortTitle: "স্ক্রিন ও গ্লাস",
    summary:
      "ফাটা গ্লাস, অচল টাচ বা কালো ডিসপ্লে? স্মার্টফোনের জন্য নিখুঁত স্ক্রিন এবং ফ্রন্ট গ্লাস প্রতিস্থাপন।",
  },
  "green-and-white-line-display-repair": {
    title: "গ্রিন ও হোয়াইট লাইন ডিসপ্লে রিপেয়ার",
    shortTitle: "গ্রিন/হোয়াইট লাইন",
    summary:
      "OLED এবং AMOLED ডিসপ্লেতে সবুজ বা সাদা লাইন সমস্যার জন্য বিশেষজ্ঞ ডিসপ্লে পরীক্ষা ও সমাধান।",
  },
  "battery-replacement": {
    title: "ব্যাটারি প্রতিস্থাপন",
    shortTitle: "ব্যাটারি প্রতিস্থাপন",
    summary:
      "দ্রুত চার্জ শেষ হওয়া, হঠাৎ ফোন বন্ধ হওয়া বা ফুলে যাওয়া ব্যাটারির নিরাপদ প্রতিস্থাপন।",
  },
  "charging-port-repair": {
    title: "চার্জিং পোর্ট রিপেয়ার",
    shortTitle: "চার্জিং পোর্ট",
    summary:
      "স্লো চার্জিং, ঢিলে USB-C বা লাইটনিং পোর্ট এবং চার্জিং সংযোগ সমস্যার সমাধান।",
  },
  "water-damage-repair": {
    title: "ওয়াটার ড্যামেজ রিপেয়ার",
    shortTitle: "ওয়াটার ড্যামেজ",
    summary:
      "পানিতে ভেজা বা তরল পদার্থ পড়া ডিভাইসের দ্রুত আল্ট্রাসোনিক ক্লিনিং ও বোর্ড রিকভারি।",
  },
  "software-and-network-issues": {
    title: "সফটওয়্যার ও নেটওয়ার্ক সমস্যা",
    shortTitle: "সফটওয়্যার ও নেটওয়ার্ক",
    summary:
      "বুট লুপ, ফার্মওয়্যার ক্র্যাশ, OS আপডেট এবং মোবাইল নেটওয়ার্ক সিগন্যাল সমস্যার সমাধান।",
  },
  "motherboard-and-chip-level-repair": {
    title: "মাদারবোর্ড ও চিপ-লেভেল রিপেয়ার",
    shortTitle: "চিপ-লেভেল বোর্ড",
    summary:
      "ডেড ফোন বা জটিল হার্ডওয়্যার সমস্যার জন্য মাইক্রো-সোল্ডারিং, IC প্রতিস্থাপন এবং লজিক-বোর্ড ডায়াগনোসিস।",
  },
  "laptop-hardware-repair": {
    title: "ল্যাপটপ হার্ডওয়্যার রিপেয়ার",
    shortTitle: "ল্যাপটপ হার্ডওয়্যার",
    summary:
      "ল্যাপটপ স্ক্রিন, কীবোর্ড, হিঞ্জ, ফ্যান, SSD/RAM আপগ্রেড এবং মাদারবোর্ড হার্ডওয়্যার রিপেয়ার।",
  },
};

export const FAQS_BN: Record<string, { question: string; answer: string }> = {
  location: {
    question: "শ্যামবাজারে সুমিত মোবাইল সার্ভিসেস কোথায় অবস্থিত?",
    answer:
      "আমাদের ঠিকানা: ১/১ বৃন্দাবন পাল লেন, ২য় তলা (1st Floor), শ্যামবাজার মেট্রো গেট নং ২-এর কাছে, শ্যামবাজার ৫ পয়েন্ট ক্রসিং, কলকাতা – ৭০০০০৪।",
  },
  hours: {
    question: "দোকান খোলার সময় কখন?",
    answer:
      "সোমবার থেকে শনিবার সকাল ১১:০০ টা থেকে রাত ৮:০০ টা পর্যন্ত এবং রবিবার দুপুর ১২:০০ টা থেকে বিকাল ৫:০০ টা পর্যন্ত খোলা থাকে।",
  },
  booking: {
    question: "দোকানে আসার আগে কি অ্যাপয়েন্টমেন্ট নিতে হবে?",
    answer:
      "দোকান খোলা থাকাকালীন আপনি সরাসরি আসতে পারেন। এছাড়াও আমাদের বুক রিপেয়ার পেজ থেকে হোয়াটসঅ্যাপে আপনার ডিভাইসের তথ্য পাঠাতে পারেন।",
  },
  diagnostics: {
    question: "আমার ডিভাইসে কী সমস্যা হয়েছে তা কীভাবে বুঝবো?",
    answer:
      "আমরা আমাদের বেঞ্চে আপনার মোবাইল বা ল্যাপটপ পরীক্ষা করে কাজ শুরু করার আগেই সঠিক সমস্যা ও রিপেয়ারের বিকল্পগুলো বুঝিয়ে দিই।",
  },
  "water-damage": {
    question: "ফোন পানিতে পড়ে গেলে কী করবো?",
    answer:
      "সাথে সাথে ডিভাইসটি বন্ধ করুন, চার্জারে লাগাবেন না এবং যত দ্রুত সম্ভব আল্ট্রাসোনিক ক্লিনিং ও বোর্ড পরীক্ষার জন্য আমাদের দোকানে নিয়ে আসুন।",
  },
  "data-safety": {
    question: "হার্ডওয়্যার রিপেয়ারের সময় আমার ডেটা কি সুরক্ষিত থাকবে?",
    answer:
      "স্ক্রিন, ব্যাটারি বা চার্জিং পোর্ট পরিবর্তনের মতো হার্ডওয়্যার রিপেয়ারে আমরা ডিভাইস রিসেট করি না। তবে সম্ভব হলে যেকোনো রিপেয়ারের আগে গুরুত্বপূর্ণ ডেটা ব্যাকআপ রাখার পরামর্শ দিই।",
  },
};
