"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * 3D Interactive Floating Mesh Card Component
 * 
 * Features:
 * - High-resolution texture mapped onto a 3D panel with rounded geometry feel.
 * - MeshPhysicalMaterial with studio glass & metallic specular reflections.
 * - Cursor-driven rotational tilt (rotation.x, rotation.y) with fluid lerp inertia damping.
 * - Floating sine-wave translation along Y-axis.
 */
export default function Interactive3DCard() {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture("/textures/hero-card.png");

  // Configure texture parameters
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const { pointer } = state;

    // Target rotations based on normalized pointer coordinates
    const targetRotX = -pointer.y * 0.35;
    const targetRotY = pointer.x * 0.45;

    // Fluid inertia damping using lerp
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      targetRotX,
      0.06
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      targetRotY,
      0.06
    );

    // Subtle floating animation along Y axis
    const floatOffset = Math.sin(state.clock.elapsedTime * 1.5) * 0.12;
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      floatOffset,
      0.08
    );
  });

  return (
    <group position={[0.6, 0, 0]}>
      {/* Back glow panel */}
      <mesh position={[0, 0, -0.15]}>
        <planeGeometry args={[3.6, 4.8]} />
        <meshBasicMaterial
          color="#A90E02"
          transparent
          opacity={0.15}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Main 3D Card Plane */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <boxGeometry args={[3.2, 4.2, 0.08]} />
        <meshPhysicalMaterial
          map={texture}
          metalness={0.65}
          roughness={0.2}
          transmission={0.08}
          thickness={0.4}
          clearcoat={0.9}
          clearcoatRoughness={0.1}
          reflectivity={0.95}
          color="#ffffff"
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Crimson Accent Bevel Frame */}
      <lineSegments position={[0, 0, 0.045]}>
        <edgesGeometry args={[new THREE.BoxGeometry(3.22, 4.22, 0.09)]} />
        <lineBasicMaterial color="#FF2D2D" linewidth={1.5} transparent opacity={0.6} />
      </lineSegments>
    </group>
  );
}
