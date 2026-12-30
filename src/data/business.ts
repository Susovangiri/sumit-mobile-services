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
  email: "sumitmobilesalesandservices@gmail.com",
  hours: {
    weekdays: "Monday – Saturday: 11:00 AM – 8:00 PM",
    sunday: "Sunday: 12:00 PM – 5:00 PM",
  },
  maps: {
    searchUrl:
      "https://www.google.com/maps/dir/22.5733159,88.3544347/Sumit+Mobile+Services,+Metro+gate+no-2,+1%2F1+Brindaban+pal+lane,1st+floor,+Shyambazar+5+Point+Crossing,+Kolkata,+West+Bengal+700004/@22.601391,88.3719738,21z/data=!4m10!4m9!1m1!4e1!1m5!1m1!1s0x3a027760ee4b6a71:0x367869866b68262f!2m2!1d88.3720901!2d22.6015158!3e2?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    embedUrl:
      "https://www.google.com/maps?q=22.6015158,88.3720901&z=19&output=embed",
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
