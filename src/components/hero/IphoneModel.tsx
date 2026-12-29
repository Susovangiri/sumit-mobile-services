"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group } from "three";

interface IphoneModelProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  paused?: boolean;
}

export function IphoneModel({
  position = [0, 0, 0],
  rotation = [0.08, -0.35, 0.03],
  paused = false,
}: IphoneModelProps) {
  const groupRef = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (groupRef.current && !paused) {
      groupRef.current.rotation.y += delta * (hovered ? 0.42 : 0.25);
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.15 : 1.12}
    >
      {/* Titanium Pro Max Frame */}
      <RoundedBox args={[1.48, 3.04, 0.14]} radius={0.2} smoothness={5}>
        <meshStandardMaterial
          color="#3a3d45"
          metalness={0.9}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Front Ceramic-Shield Glass */}
      <RoundedBox
        args={[1.38, 2.92, 0.02]}
        radius={0.16}
        smoothness={4}
        position={[0, 0, 0.068]}
      >
        <meshPhysicalMaterial
          color="#050811"
          metalness={0.12}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </RoundedBox>

      {/* OLED Display Panel */}
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[1.28, 2.76]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#1d4ed8"
          emissiveIntensity={0.22}
          roughness={0.15}
        />
      </mesh>

      {/* Dynamic Island */}
      <RoundedBox
        args={[0.36, 0.085, 0.012]}
        radius={0.04}
        smoothness={3}
        position={[0, 1.24, 0.085]}
      >
        <meshStandardMaterial color="#020617" roughness={0.18} />
      </RoundedBox>

      {/* Rear Matte Textured Glass */}
      <RoundedBox
        args={[1.38, 2.92, 0.015]}
        radius={0.16}
        smoothness={4}
        position={[0, 0, -0.068]}
      >
        <meshPhysicalMaterial
          color="#272b33"
          metalness={0.38}
          roughness={0.22}
          clearcoat={0.75}
        />
      </RoundedBox>

      {/* Pro Max Camera Plateau */}
      <RoundedBox
        args={[1.18, 0.62, 0.045]}
        radius={0.12}
        smoothness={4}
        position={[0, 0.98, -0.088]}
      >
        <meshStandardMaterial
          color="#1b1e24"
          metalness={0.82}
          roughness={0.22}
        />
      </RoundedBox>

      {/* Triple Pro Camera Lenses */}
      {[
        [-0.36, 1.09, -0.115],
        [-0.36, 0.85, -0.115],
        [-0.08, 0.97, -0.115],
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.105, 0.105, 0.025, 28]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.92}
              roughness={0.15}
            />
          </mesh>
          <mesh position={[0, 0, -0.014]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.01, 24]} />
            <meshStandardMaterial
              color="#020617"
              metalness={0.95}
              roughness={0.08}
            />
          </mesh>
        </group>
      ))}

      {/* LiDAR & Flash */}
      <mesh position={[0.36, 1.08, -0.112]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.012, 18]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0.36, 0.86, -0.112]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.012, 18]} />
        <meshStandardMaterial color="#090d16" roughness={0.2} />
      </mesh>

      {/* Side Power, Action & Volume Buttons */}
      <mesh position={[0.75, 0.35, 0]}>
        <boxGeometry args={[0.022, 0.32, 0.042]} />
        <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[-0.75, 0.68, 0]}>
        <boxGeometry args={[0.022, 0.12, 0.042]} />
        <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[-0.75, 0.42, 0]}>
        <boxGeometry args={[0.022, 0.2, 0.042]} />
        <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
      </mesh>
      <mesh position={[-0.75, 0.14, 0]}>
        <boxGeometry args={[0.022, 0.2, 0.042]} />
        <meshStandardMaterial color="#64748b" metalness={0.92} roughness={0.18} />
      </mesh>
    </group>
  );
}
