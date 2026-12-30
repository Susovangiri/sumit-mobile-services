import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "accent";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

const variantStyles: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary:
    "bg-[#0F3D2E] text-[#FAF3E8] font-semibold hover:bg-[#126B55] shadow-md shadow-[#0F3D2E]/20",
  secondary:
    "bg-bg-card text-text-primary border border-[rgba(15,61,46,0.2)] hover:border-[#0F3D2E] hover:bg-bg-secondary",
  outline:
    "border border-[rgba(15,61,46,0.25)] bg-bg-card/85 text-text-primary hover:border-[#0F3D2E] hover:bg-bg-card",
  accent:
    "bg-[#126B55] text-[#FAF3E8] font-semibold hover:bg-[#0F3D2E] shadow-md shadow-[#0F3D2E]/20",
};

const sizeStyles: Record<NonNullable<ButtonLinkProps["size"]>, string> = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-highlight active:scale-[0.98]",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
