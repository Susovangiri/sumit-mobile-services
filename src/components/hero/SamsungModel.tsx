"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group } from "three";

interface SamsungModelProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  paused?: boolean;
}

export function SamsungModel({
  position = [0.85, -0.1, -0.15],
  rotation = [-0.08, -0.4, 0.06],
  paused = false,
}: SamsungModelProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current && !paused) {
      groupRef.current.rotation.y -= delta * (hovered ? 0.35 : 0.16);
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.03 : 1}
    >
      {/* Armor-Aluminum Frame */}
      <RoundedBox args={[1.36, 2.76, 0.12]} radius={0.08} smoothness={4}>
        <meshStandardMaterial
          color="#334155"
          metalness={0.85}
          roughness={0.24}
        />
      </RoundedBox>

      {/* Edge-to-Edge Front Glass */}
      <RoundedBox
        args={[1.28, 2.66, 0.02]}
        radius={0.06}
        smoothness={4}
        position={[0, 0, 0.058]}
      >
        <meshPhysicalMaterial
          color="#090d16"
          metalness={0.12}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>

      {/* Subtle Display Glow */}
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[1.2, 2.54]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#2563eb"
          emissiveIntensity={0.14}
          roughness={0.2}
        />
      </mesh>

      {/* Punch-Hole Front Camera */}
      <mesh position={[0, 1.18, 0.074]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.01, 16]} />
        <meshStandardMaterial color="#020617" roughness={0.2} />
      </mesh>

      {/* Rear Glass */}
      <RoundedBox
        args={[1.28, 2.66, 0.015]}
        radius={0.06}
        smoothness={4}
        position={[0, 0, -0.058]}
      >
        <meshPhysicalMaterial
          color="#e2e8f0"
          metalness={0.2}
          roughness={0.15}
          clearcoat={0.9}
        />
      </RoundedBox>

      {/* Vertical Triple Camera Rings */}
      {[1.02, 0.74, 0.46].map((yPos, i) => (
        <mesh
          key={i}
          position={[-0.38, yPos, -0.074]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.09, 0.09, 0.025, 24]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>
      ))}

      {/* Side Buttons */}
      <mesh position={[0.69, 0.25, 0]}>
        <boxGeometry args={[0.02, 0.36, 0.035]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.69, -0.15, 0]}>
        <boxGeometry args={[0.02, 0.22, 0.035]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
