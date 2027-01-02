import { NavLinkItem } from "@/types";

export const BUSINESS_INFO = {
  name: "Sumit Mobile Private Limited",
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
      "https://www.google.com/maps/place/Sumit+Mobile+Services/@22.6024097,88.3730101,18z/data=!4m6!3m5!1s0x3a027760ee4b6a71:0x367869866b68262f!8m2!3d22.6015158!4d88.3720901!16s%2Fg%2F11qmr7xdxl?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    embedUrl:
      "https://www.google.com/maps?q=Sumit+Mobile+Services,+Shyambazar,+Kolkata&z=18&output=embed",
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
