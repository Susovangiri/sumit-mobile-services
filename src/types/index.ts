export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: "mobile" | "laptop" | "board";
  image: string;
  iconName:
    | "Smartphone"
    | "Monitor"
    | "BatteryCharging"
    | "PlugZap"
    | "Droplets"
    | "Wifi"
    | "Cpu"
    | "Laptop";
  summary: string;
  description: string;
  symptoms: string[];
  processSteps: string[];
  supportedDevices: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  deviceType: string;
  brandModel: string;
  serviceSlug: string;
  issueDescription: string;
  preferredTime: string;
}
