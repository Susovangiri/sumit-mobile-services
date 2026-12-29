import {
  BatteryCharging,
  Cpu,
  Droplets,
  Laptop,
  Monitor,
  PlugZap,
  Smartphone,
  Wifi,
} from "lucide-react";
import type { ServiceItem } from "@/types";

interface ServiceIconProps {
  name: ServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Monitor":
      return <Monitor className={className} />;
    case "BatteryCharging":
      return <BatteryCharging className={className} />;
    case "PlugZap":
      return <PlugZap className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Wifi":
      return <Wifi className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Laptop":
      return <Laptop className={className} />;
  }
}
