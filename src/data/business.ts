import { NavLinkItem } from "@/types";

export const BUSINESS_INFO = {
  name: "Sumit Mobile Services",
  aka: "Sumit Mobile Sales & Service",
  tagline: "Precision Mobile & Laptop Repair in Shyambazar, Kolkata",
  address: {
    line1: "1/1 Brindaban Pal Lane, 1st Floor",
    landmark: "Near Shyambazar Metro Gate No. 2, Shyambazar 5 Point Crossing",
    city: "Kolkata",
    state: "West Bengal",
    postalCode: "700004",
    country: "India",
    full: "1/1 Brindaban Pal Lane, 1st Floor, Near Shyambazar Metro Gate No. 2, Shyambazar 5 Point Crossing, Kolkata, West Bengal – 700004",
  },
  phones: {
    primary: "+91 62901 53123",
    primaryRaw: "916290153123",
    secondary: "+91 85839 02379",
    secondaryRaw: "918583902379",
  },
  hours: {
    weekdays: "Monday – Saturday: 11:00 AM – 8:00 PM",
    sunday: "Sunday: 12:00 PM – 5:00 PM",
  },
  maps: {
    searchUrl:
      "https://www.google.com/maps/search/?api=1&query=1%2F1+Brindaban+Pal+Lane+Shyambazar+Kolkata+700004",
    embedUrl:
      "https://www.google.com/maps?q=Shyambazar+5+Point+Crossing+Kolkata+700004&output=embed",
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Book Repair", href: "/book-repair" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
