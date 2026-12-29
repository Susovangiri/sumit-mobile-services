"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { Timer, type Group } from "three";
import { Cpu, Layers, Smartphone } from "lucide-react";

function ExplodedLayers() {
  const groupRef = useRef<Group>(null);
  const timerRef = useRef<Timer | null>(null);

  useEffect(() => {
    const timer = new Timer();
    timer.connect(document);
    timerRef.current = timer;
    return () => {
      timer.dispose();
      timerRef.current = null;
    };
  }, []);

  useFrame(() => {
    const timer = timerRef.current;
    if (!timer) return;
    timer.update();
    const delta = timer.getDelta();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.25, -0.4, 0]}>
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.25}>
        {/* Back Housing */}
        <RoundedBox
          args={[1.4, 2.7, 0.06]}
          radius={0.14}
          smoothness={3}
          position={[0, 0, -0.55]}
        >
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.8}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Logic Board / Motherboard Layer */}
        <RoundedBox
          args={[1.15, 2.2, 0.05]}
          radius={0.08}
          smoothness={3}
          position={[0, 0, -0.15]}
        >
          <meshStandardMaterial
            color="#078765"
            metalness={0.45}
            roughness={0.35}
          />
        </RoundedBox>

        {/* Processor / IC */}
        <RoundedBox
          args={[0.38, 0.38, 0.04]}
          radius={0.04}
          smoothness={2}
          position={[0.15, 0.35, -0.1]}
        >
          <meshStandardMaterial
            color="#101827"
            metalness={0.75}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Battery Pack */}
        <RoundedBox
          args={[0.85, 1.15, 0.07]}
          radius={0.06}
          smoothness={3}
          position={[-0.1, -0.35, 0.22]}
        >
          <meshStandardMaterial
            color="#334155"
            metalness={0.5}
            roughness={0.4}
          />
        </RoundedBox>

        {/* Front Glass / OLED */}
        <RoundedBox
          args={[1.38, 2.68, 0.03]}
          radius={0.14}
          smoothness={3}
          position={[0, 0, 0.6]}
        >
          <meshPhysicalMaterial
            color="#0f172a"
            metalness={0.1}
            roughness={0.08}
            clearcoat={1}
            transparent
            opacity={0.88}
          />
        </RoundedBox>
      </Float>
    </group>
  );
}

function ShowcaseFallback() {
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-center gap-4 rounded-3xl border border-navy/10 bg-navy p-8 text-pure-white">
      <div className="flex items-center gap-4">
        <Smartphone className="h-10 w-10 text-emerald-light" />
        <Layers className="h-10 w-10 text-accent" />
        <Cpu className="h-10 w-10 text-emerald-light" />
      </div>
      <p className="text-center text-sm text-pure-white/75">
        Multi-layer smartphone &amp; motherboard diagnostics
      </p>
    </div>
  );
}

function checkCanRender3D(): boolean {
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

export function ExplodedRepairScene() {
  const [canRender3D] = useState<boolean>(checkCanRender3D);

  if (!canRender3D) {
    return <ShowcaseFallback />;
  }

  return (
    <div className="h-[340px] w-full rounded-3xl bg-navy/95 sm:h-[400px]">
      <Canvas
        camera={{ position: [0.4, 0.2, 4.8], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 5]} intensity={1.2} />
        <pointLight position={[-3, 1, 3]} intensity={2.0} color="#078765" />
        <ExplodedLayers />
      </Canvas>
    </div>
  );
}
