import { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    slug: "mobile-screen-and-glass-replacement",
    title: "Mobile Screen & Glass Replacement",
    shortTitle: "Screen & Glass",
    category: "mobile",
    image: "/images/services/Mobile Screen & Glass Replacement.png",
    iconName: "Smartphone",
    summary:
      "Cracked glass, dead touch, or blacked-out display? Precision screen and front glass replacement for smartphones.",
    description:
      "We diagnose whether only the outer glass is damaged or the full display assembly needs replacement, using clean dust-free alignment and careful frame sealing.",
    symptoms: [
      "Shattered or cracked front glass",
      "Unresponsive or ghost touch areas",
      "Dead pixels, ink spots, or no display",
      "Flickering or dim backlight",
    ],
    processSteps: [
      "Display and touch digitizer inspection",
      "Safe disassembly and adhesive cleanup",
      "New display/glass fitting and frame alignment",
      "Touch, brightness, and sensor verification",
    ],
    supportedDevices: ["Android Smartphones", "iPhone Models", "Tablets"],
  },
  {
    slug: "green-and-white-line-display-repair",
    title: "Green & White Line Display Repair",
    shortTitle: "Green/White Line",
    category: "mobile",
    image: "/images/services/Green & White Line Display Repair.png",
    iconName: "Monitor",
    summary:
      "Targeted diagnostics and repair for vertical green, pink, or white lines on OLED and AMOLED smartphone screens.",
    description:
      "Vertical green or white lines often appear after updates, minor drops, or flex cable stress. We inspect the display flex, connector, and panel to recommend the right repair path.",
    symptoms: [
      "Vertical green, pink, or white lines on screen",
      "Lines appearing after OS update or minor impact",
      "Intermittent screen tint or flicker",
    ],
    processSteps: [
      "OLED/AMOLED panel and flex cable inspection",
      "Connector and display IC check",
      "Precision flex/display repair or replacement",
      "Extended display stability check",
    ],
    supportedDevices: ["AMOLED & OLED Smartphones", "Flagship Android & iOS"],
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    shortTitle: "Battery",
    category: "mobile",
    image: "/images/services/Battery Replacement.png",
    iconName: "BatteryCharging",
    summary:
      "Resolve rapid battery drain, unexpected shutdowns, or swollen cells with safe battery replacement.",
    description:
      "Degraded batteries reduce performance and can swell inside the chassis. We safely remove old cells, clean adhesive channels, and install a fresh battery.",
    symptoms: [
      "Battery draining unusually fast",
      "Phone shutting down at 20%–30% charge",
      "Swollen back panel or lifted screen",
      "Device overheating during normal use",
    ],
    processSteps: [
      "Battery health and charging current check",
      "Safe removal of aged or swollen cell",
      "New battery installation and terminal check",
      "Charge-discharge stability verification",
    ],
    supportedDevices: ["Smartphones", "Tablets", "Laptops"],
  },
  {
    slug: "charging-port-repair",
    title: "Charging Port Repair",
    shortTitle: "Charging Port",
    category: "mobile",
    image: "/images/services/Charging Port Repair.png",
    iconName: "PlugZap",
    summary:
      "Fix loose USB-C, Lightning, or micro-USB ports, slow charging, and cable detection issues.",
    description:
      "Dust buildup, bent pins, or worn solder joints can stop your device from charging reliably. We clean, repair, or replace the charging sub-board and port.",
    symptoms: [
      "Cable needs to be held at an angle to charge",
      "Slow charging or no fast-charge detection",
      "USB data transfer not working",
      "Moisture or debris warning on port",
    ],
    processSteps: [
      "Port pin and charging voltage inspection",
      "Ultrasonic/precision cleaning or port replacement",
      "Charging IC and sub-board continuity test",
      "Fast-charging and data sync verification",
    ],
    supportedDevices: ["USB-C Smartphones", "iPhones", "Laptops"],
  },
  {
    slug: "water-damage-repair",
    title: "Water Damage Repair",
    shortTitle: "Water Damage",
    category: "board",
    image: "/images/services/Water Damage Repair.png",
    iconName: "Droplets",
    summary:
      "Emergency liquid-spill cleaning, corrosion removal, and short-circuit diagnostics for water-damaged devices.",
    description:
      "Time matters after liquid exposure. We disassemble the device, perform ultrasonic board cleaning, remove oxidation, and test each rail before powering on.",
    symptoms: [
      "Device dropped in water or exposed to rain",
      "Won't power on after liquid spill",
      "Speaker muffled or camera lens fogged",
      "Random restarts or overheating after moisture",
    ],
    processSteps: [
      "Immediate battery disconnection and inspection",
      "Ultrasonic cleaning and corrosion removal",
      "Short-circuit and power-rail diagnostics",
      "Component-level restoration and testing",
    ],
    supportedDevices: ["Smartphones", "Tablets", "Laptops"],
  },
  {
    slug: "software-and-network-issues",
    title: "Software & Network Issues",
    shortTitle: "Software & Network",
    category: "mobile",
    image: "/images/services/Software & Network Issues.png",
    iconName: "Wifi",
    summary:
      "Fix boot loops, OS crashes, Wi-Fi/Bluetooth drops, and cellular network or SIM detection problems.",
    description:
      "From stuck firmware updates to baseband and antenna issues, we diagnose both software corruption and hardware network faults.",
    symptoms: [
      "Stuck on brand logo or boot loop",
      "No service, SIM not detected, or weak signal",
      "Wi-Fi or Bluetooth toggle greyed out",
      "Frequent app crashes or system lag",
    ],
    processSteps: [
      "Firmware and baseband diagnostics",
      "Safe OS flashing or network calibration",
      "Antenna and RF connector check if hardware-related",
      "Call, data, and Wi-Fi stability test",
    ],
    supportedDevices: ["Android Devices", "iOS Devices", "Laptops"],
  },
  {
    slug: "motherboard-and-chip-level-repair",
    title: "Motherboard & Chip-Level Repair",
    shortTitle: "Motherboard",
    category: "board",
    image: "/images/services/Motherboard & Chip-Level Repair.png",
    iconName: "Cpu",
    summary:
      "Micro-soldering, IC replacement, and logic-board diagnostics for dead or complex hardware faults.",
    description:
      "When a device has a dead motherboard, power IC failure, or damaged traces, our chip-level bench handles schematic diagnostics and micro-soldering.",
    symptoms: [
      "Completely dead phone with no charging response",
      "Overheating near CPU or power IC",
      "No backlight, no audio IC, or no touch IC",
      "Failed previous repair attempts",
    ],
    processSteps: [
      "Thermal and multimeter power-rail diagnosis",
      "Microscope inspection of board traces and ICs",
      "Precision micro-soldering / IC replacement",
      "Full-load stability and stress testing",
    ],
    supportedDevices: ["Smartphone Logic Boards", "Laptop Motherboards"],
  },
  {
    slug: "laptop-hardware-repair",
    title: "Laptop Hardware Repair",
    shortTitle: "Laptop Repair",
    category: "laptop",
    image: "/images/services/Laptop Hardware Repair.png",
    iconName: "Laptop",
    summary:
      "Laptop screen, keyboard, hinge, fan, SSD/RAM upgrade, and motherboard hardware repairs.",
    description:
      "We service everyday and professional laptops for display issues, thermal throttling, broken hinges, charging jacks, and internal hardware upgrades.",
    symptoms: [
      "Broken laptop screen or hinge damage",
      "Non-working keyboard keys or trackpad",
      "Loud fan noise and overheating",
      "Slow performance needing SSD/RAM upgrade",
    ],
    processSteps: [
      "Complete hardware and thermal assessment",
      "Component replacement or upgrade installation",
      "Internal dust cleaning and thermal paste service",
      "Boot, display, and port verification",
    ],
    supportedDevices: ["Windows Laptops", "MacBooks", "Business Notebooks"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
