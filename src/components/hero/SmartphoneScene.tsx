"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import { Smartphone } from "lucide-react";
import { IphoneModel } from "@/components/hero/IphoneModel";

function checkWebGL(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

function StaticFallback() {
  return (
    <div className="flex h-[380px] w-full items-center justify-center rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 p-6 sm:h-[460px]">
      <div className="flex items-center gap-6">
        <div className="flex h-56 w-28 flex-col items-center justify-between rounded-3xl border-2 border-slate-700 bg-slate-900 p-3 shadow-xl">
          <div className="h-1.5 w-10 rounded-full bg-slate-700" />
          <Smartphone className="h-8 w-8 text-blue-400" />
          <div className="h-1 w-8 rounded-full bg-slate-700" />
        </div>
        <div className="flex h-60 w-30 flex-col items-center justify-between rounded-2xl border-2 border-slate-600 bg-slate-800 p-3 shadow-xl">
          <div className="h-2 w-2 rounded-full bg-slate-600" />
          <Smartphone className="h-8 w-8 text-blue-300" />
          <div className="h-1 w-8 rounded-full bg-slate-600" />
        </div>
      </div>
    </div>
  );
}

export function SmartphoneScene() {
  const [canRender3D] = useState<boolean>(checkWebGL);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const handleVisibility = () => {
      setIsTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  if (!canRender3D) {
    return <StaticFallback />;
  }

  return (
    <div
      className="relative h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[480px] lg:h-[520px]"
      aria-label="Interactive 3D smartphones — drag to rotate"
    >
      <Canvas
        camera={{ position: [0, 0.15, 5.4], fov: 40 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 6, 5]} intensity={1.4} />
        <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#bfdbfe" />
        <pointLight position={[0, 2, 3]} intensity={1.1} color="#ffffff" />

        <Float
          speed={isTabHidden ? 0 : 1.5}
          rotationIntensity={0.12}
          floatIntensity={0.25}
        >
          <IphoneModel paused={isTabHidden} />
        </Float>

        <ContactShadows
          position={[0, -1.75, 0]}
          opacity={0.28}
          scale={7}
          blur={2.4}
          far={4}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
      <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-slate-200 bg-pure-white/85 px-3 py-1 text-[11px] font-medium text-slate-500 shadow-xs backdrop-blur-xs">
        Drag to rotate 3D phones
      </p>
    </div>
  );
}
