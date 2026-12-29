"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroContent } from "@/components/hero/HeroContent";

gsap.registerPlugin(ScrollTrigger);

const SmartphoneScene = dynamic(
  () =>
    import("@/components/hero/SmartphoneScene").then(
      (m) => m.SmartphoneScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 sm:h-[480px] lg:h-[520px]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
      </div>
    ),
  }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || !sectionRef.current || !sceneWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(sceneWrapRef.current, {
        y: -28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-pure-white via-slate-50/70 to-pure-white py-12 sm:py-16 lg:py-20"
    >
      <div className="container-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div ref={sceneWrapRef} className="order-2 lg:order-1">
          <SmartphoneScene />
        </div>
        <div className="order-1 lg:order-2">
          <HeroContent />
        </div>
      </div>
    </section>
  );
}
