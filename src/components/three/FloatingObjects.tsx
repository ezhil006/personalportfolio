"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Floating 3D geometric objects that orbit slowly.
 * Includes wireframe icosahedron, distorted torus, and octahedron.
 */
export default function FloatingObjects() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();
    group.current.rotation.y = time * 0.05;

    // Subtle mouse-follow
    group.current.position.x = state.pointer.x * 0.2;
    group.current.position.y = state.pointer.y * 0.1;
  });

  return (
    <group ref={group}>
      {/* Wireframe Icosahedron */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-3, 1, -2]}>
          <icosahedronGeometry args={[0.7, 1]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.15}
          />
        </mesh>
      </Float>

      {/* Distorted Sphere */}
      <Float speed={1} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh position={[3, -1, -1]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            color="#7c3aed"
            transparent
            opacity={0.12}
            distort={0.4}
            speed={2}
            wireframe
          />
        </mesh>
      </Float>

      {/* Octahedron */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
        <mesh position={[1.5, 2, -3]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshBasicMaterial
            color="#ff006e"
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>
      </Float>

      {/* Torus Knot */}
      <Float speed={0.8} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[-2, -2, -2]}>
          <torusKnotGeometry args={[0.4, 0.1, 64, 8, 2, 3]} />
          <meshBasicMaterial
            color="#ffd700"
            wireframe
            transparent
            opacity={0.08}
          />
        </mesh>
      </Float>

      {/* Small glowing dots */}
      {[
        { pos: [2, 1.5, -1] as [number, number, number], color: "#00f0ff" },
        { pos: [-1.5, -0.5, 0] as [number, number, number], color: "#7c3aed" },
        { pos: [0, 2.5, -2] as [number, number, number], color: "#ff006e" },
        { pos: [-3, 0.5, -3] as [number, number, number], color: "#ffd700" },
      ].map((dot, i) => (
        <Float key={i} speed={1 + i * 0.3} floatIntensity={0.5}>
          <mesh position={dot.pos}>
            <sphereGeometry args={[0.03, 16, 16]} />
            <meshBasicMaterial color={dot.color} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
