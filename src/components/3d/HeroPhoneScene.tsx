"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { Timer, type Group } from "three";
import { Cpu, Smartphone, Wrench } from "lucide-react";

function SmartphoneModel() {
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
      groupRef.current.rotation.y += delta * 0.28;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.12, -0.35, 0.04]}>
      <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.35}>
        {/* Aluminum / Titanium Frame */}
        <RoundedBox args={[1.45, 2.9, 0.14]} radius={0.16} smoothness={4}>
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.85}
            roughness={0.22}
          />
        </RoundedBox>

        {/* Glass Display */}
        <RoundedBox
          args={[1.34, 2.78, 0.02]}
          radius={0.12}
          smoothness={4}
          position={[0, 0, 0.072]}
        >
          <meshPhysicalMaterial
            color="#0b1220"
            metalness={0.15}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.08}
          />
        </RoundedBox>

        {/* Subtle Emerald Screen Glow */}
        <mesh position={[0, 0, 0.084]}>
          <planeGeometry args={[1.22, 2.55]} />
          <meshStandardMaterial
            color="#078765"
            emissive="#078765"
            emissiveIntensity={0.38}
            roughness={0.2}
          />
        </mesh>

        {/* Camera Bump */}
        <RoundedBox
          args={[0.52, 0.52, 0.04]}
          radius={0.08}
          smoothness={3}
          position={[-0.36, 0.98, -0.08]}
        >
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.7}
            roughness={0.3}
          />
        </RoundedBox>
      </Float>

      {/* Floating Precision Screwdriver */}
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.5}>
        <group position={[1.35, 0.55, 0.25]} rotation={[0.4, 0.2, -0.5]}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.55, 16]} />
            <meshStandardMaterial
              color="#078765"
              metalness={0.4}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, -0.25, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.45, 12]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
        </group>
      </Float>

      {/* Floating IC Chip */}
      <Float speed={2.0} rotationIntensity={0.35} floatIntensity={0.45}>
        <RoundedBox
          args={[0.42, 0.42, 0.06]}
          radius={0.04}
          smoothness={2}
          position={[-1.3, -0.45, 0.3]}
          rotation={[0.3, 0.5, 0.2]}
        >
          <meshStandardMaterial
            color="#101827"
            metalness={0.65}
            roughness={0.28}
          />
        </RoundedBox>
      </Float>
    </group>
  );
}

function HeroFallback() {
  return (
    <div className="relative flex h-[360px] w-full items-center justify-center rounded-3xl border border-pure-white/10 bg-navy/60 p-6 sm:h-[420px]">
      <div className="relative flex h-64 w-36 flex-col items-center justify-between rounded-[2rem] border-2 border-emerald/60 bg-gradient-to-b from-slate-900 to-navy p-4 shadow-2xl shadow-emerald/20">
        <div className="h-1.5 w-12 rounded-full bg-pure-white/20" />
        <div className="flex flex-col items-center gap-2 text-center">
          <Smartphone className="h-10 w-10 text-emerald-light" />
          <span className="text-xs font-medium text-pure-white/80">
            Precision Repair
          </span>
        </div>
        <div className="h-1 w-10 rounded-full bg-emerald/60" />
      </div>
      <div className="absolute right-8 top-10 rounded-2xl border border-pure-white/10 bg-navy/90 p-3 text-emerald-light shadow-lg">
        <Wrench className="h-5 w-5" />
      </div>
      <div className="absolute bottom-10 left-8 rounded-2xl border border-pure-white/10 bg-navy/90 p-3 text-accent shadow-lg">
        <Cpu className="h-5 w-5" />
      </div>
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

export function HeroPhoneScene() {
  const [canRender3D] = useState<boolean>(checkCanRender3D);

  if (!canRender3D) {
    return <HeroFallback />;
  }

  return (
    <div className="relative h-[360px] w-full sm:h-[440px]">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[4, 5, 5]} intensity={1.3} />
        <pointLight position={[-3, 1, 3]} intensity={2.2} color="#078765" />
        <pointLight position={[3, -2, -2]} intensity={1.0} color="#f5a623" />
        <SmartphoneModel />
      </Canvas>
    </div>
  );
}
