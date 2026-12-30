"use client";

import type { ReactNode } from "react";

interface SmoothAnchorLinkProps {
  targetId: string;
  className?: string;
  children: ReactNode;
}

export function SmoothAnchorLink({
  targetId,
  className,
  children,
}: SmoothAnchorLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      onClick={(e) => {
        const el = document.getElementById(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }}
      className={className}
    >
      {children}
    </a>
  );
}
