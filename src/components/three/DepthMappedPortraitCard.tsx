"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * Volumetric 3D Relief Portrait Model & Interactive Multi-Pose Gallery Stack
 * 
 * Features:
 * - True 3D Volumetric Geometry: Extracts heightmap data from depth textures onto a high-density vertex grid (160x160) with computed 3D vertex normals, morphing the portrait image into a real physical 3D relief sculpture model.
 * - Multi-Pose Studio Gallery Carousel: Smoothly cycles between all 4 studio poses (/textures/portrait_1.jpg to portrait_4.jpg).
 * - Interactive 3D Click & Auto-Cycle: Click the 3D model or let it auto-cycle every 4.5s with a 3D spin flip animation.
 * - Scroll-Driven 3D Motion & Parallax: Pitch, yaw, roll tilt, depth recession into Z, and Y translation on scroll.
 * - Dual Specular Studio Lights: Cursor tracking spotlight (#FF2D2D) and warm rim light (#FFFBD4) bouncing off the volumetric 3D face, suit, and shoulders.
 */
export default function DepthMappedPortraitCard() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const glowMeshRef = useRef<THREE.Mesh>(null);
  const borderRef = useRef<THREE.LineSegments>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const flipAngleRef = useRef(0);
  const targetFlipRef = useRef(0);

  // Scroll tracking
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight || 800;
      scrollRef.current = Math.min(Math.max(window.scrollY / heroHeight, 0), 1.5);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-cycle active pose every 4.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % 4);
      targetFlipRef.current += Math.PI * 2;
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Handle direct click on 3D model
  const handleCardClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % 4);
    targetFlipRef.current += Math.PI * 2;
  };

  // Load all 4 user portrait textures + depth map
  const p1 = useTexture("/textures/portrait_1.jpg");
  const p2 = useTexture("/textures/portrait_2.jpg");
  const p3 = useTexture("/textures/portrait_3.jpg");
  const p4 = useTexture("/textures/portrait_4.jpg");
  const depthTexture = useTexture("/textures/portrait_depth.png");

  const textures = [p1, p2, p3, p4];

  // Configure texture parameters
  textures.forEach((tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
  });

  depthTexture.generateMipmaps = true;
  depthTexture.minFilter = THREE.LinearFilter;
  depthTexture.magFilter = THREE.LinearFilter;

  // Construct True 3D Volumetric Relief Geometry with Per-Vertex Displacement & Real 3D Normals
  const volumetricGeometry = useMemo(() => {
    const segments = 160;
    const geom = new THREE.PlaneGeometry(3.3, 4.4, segments, segments);

    if (typeof window === "undefined" || !depthTexture.image) return geom;

    try {
      const canvas = document.createElement("canvas");
      canvas.width = segments + 1;
      canvas.height = segments + 1;
      const ctx = canvas.getContext("2d");

      if (ctx && depthTexture.image) {
        ctx.drawImage(
          depthTexture.image as unknown as CanvasImageSource,
          0,
          0,
          segments + 1,
          segments + 1
        );
        const imgData = ctx.getImageData(0, 0, segments + 1, segments + 1).data;
        const positions = geom.attributes.position;

        for (let i = 0; i < positions.count; i++) {
          const xIdx = i % (segments + 1);
          const yIdx = Math.floor(i / (segments + 1));
          const pixelIdx = (yIdx * (segments + 1) + xIdx) * 4;

          const r = imgData[pixelIdx] || 0;
          const g = imgData[pixelIdx + 1] || 0;
          const b = imgData[pixelIdx + 2] || 0;
          const brightness = (r + g + b) / (3 * 255);

          // Volumetric Z displacement shaping subject torso and facial features into 3D
          const zDepth = Math.pow(brightness, 1.2) * 0.38;
          positions.setZ(i, zDepth);
        }

        positions.needsUpdate = true;
        geom.computeVertexNormals();
      }
    } catch (e) {
      console.warn("Could not compute procedural 3D vertex normals:", e);
    }

    return geom;
  }, [depthTexture]);

  useFrame((state) => {
    if (!groupRef.current || !meshRef.current) return;

    const { pointer } = state;
    const time = performance.now() * 0.001;
    const scrollP = scrollRef.current;

    // 1. Interactive 3D Card Flip Interpolation
    flipAngleRef.current = THREE.MathUtils.lerp(
      flipAngleRef.current,
      targetFlipRef.current,
      0.1
    );

    // 2. Cursor + Scroll Rotations (Pitch, Yaw, Roll)
    const cursorRotX = -pointer.y * 0.26;
    const cursorRotY = pointer.x * 0.26;
    const cursorRotZ = pointer.x * -0.06;

    const scrollRotX = -scrollP * 0.35;
    const scrollRotY = scrollP * 0.25;
    const scrollRotZ = -scrollP * 0.15;

    const targetRotX = cursorRotX + scrollRotX;
    const targetRotY = cursorRotY + scrollRotY + Math.sin(flipAngleRef.current) * 0.25;
    const targetRotZ = cursorRotZ + scrollRotZ;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.08
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.08
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      0.08
    );

    // 3. Scroll Parallax Translation & Scale
    const targetGroupY = -scrollP * 2.2;
    const targetGroupZ = -scrollP * 1.6;
    const targetScale = Math.max(1.0 - scrollP * 0.25, 0.65);

    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetGroupY,
      0.08
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetGroupZ,
      0.08
    );
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.08)
    );

    // 4. Multi-Layer Spatial Parallax
    if (glowMeshRef.current) {
      glowMeshRef.current.position.x = THREE.MathUtils.lerp(
        glowMeshRef.current.position.x,
        pointer.x * -0.4,
        0.06
      );
      glowMeshRef.current.position.y = THREE.MathUtils.lerp(
        glowMeshRef.current.position.y,
        pointer.y * -0.4,
        0.06
      );
    }

    if (borderRef.current) {
      borderRef.current.position.x = THREE.MathUtils.lerp(
        borderRef.current.position.x,
        pointer.x * 0.15,
        0.1
      );
      borderRef.current.position.y = THREE.MathUtils.lerp(
        borderRef.current.position.y,
        pointer.y * 0.15,
        0.1
      );
    }

    // 5. Dynamic Dual Studio Lights
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        pointer.x * 4.2,
        0.1
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        pointer.y * 4.2 - scrollP * 2.0,
        0.1
      );
      const dist = Math.sqrt(pointer.x * pointer.x + pointer.y * pointer.y);
      lightRef.current.intensity = THREE.MathUtils.lerp(
        lightRef.current.intensity,
        3.8 + dist * 2.5 + scrollP * 1.5,
        0.1
      );
    }

    if (rimLightRef.current) {
      rimLightRef.current.position.x = 2.5 + Math.sin(time * 1.5) * 0.5;
      rimLightRef.current.position.y = 2.5 + Math.cos(time * 1.2) * 0.5 - scrollP * 1.5;
    }

    // 6. Idle Floating Wave Motion
    const floatY = Math.sin(time * 1.8) * 0.08;
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      floatY,
      0.08
    );
  });

  const nextIdx = (activeIdx + 1) % 4;
  const prevIdx = (activeIdx + 3) % 4;

  return (
    <group ref={groupRef} position={[0.4, 0, 0]}>
      {/* Primary Dynamic Point Light (Electric Crimson #FF2D2D) */}
      <pointLight
        ref={lightRef}
        position={[0, 0, 3.2]}
        intensity={4.2}
        distance={10}
        color="#FF2D2D"
      />

      {/* Secondary Rim Specular Light (Lemon Chiffon #FFFBD4) */}
      <pointLight
        ref={rimLightRef}
        position={[2.8, 2.8, 2.2]}
        intensity={3.0}
        distance={8}
        color="#FFFBD4"
      />

      {/* Layer 1: Reactive Background Crimson Glow Plane */}
      <mesh ref={glowMeshRef} position={[0, 0, -0.45]} scale={[1.28, 1.28, 1]}>
        <planeGeometry args={[3.4, 4.5]} />
        <meshBasicMaterial color="#A90E02" transparent opacity={0.45} />
      </mesh>

      {/* Layer 2: Stack Back Card 2 (Rotated -0.06rad) */}
      <mesh position={[-0.14, -0.08, -0.25]} rotation={[0, 0, -0.06]}>
        <planeGeometry args={[3.3, 4.4]} />
        <meshStandardMaterial
          map={textures[prevIdx]}
          roughness={0.4}
          metalness={0.2}
          color="#888888"
        />
      </mesh>

      {/* Layer 3: Stack Back Card 1 (Rotated +0.05rad) */}
      <mesh position={[0.12, -0.04, -0.12]} rotation={[0, 0, 0.05]}>
        <planeGeometry args={[3.3, 4.4]} />
        <meshStandardMaterial
          map={textures[nextIdx]}
          roughness={0.35}
          metalness={0.2}
          color="#aaaaaa"
        />
      </mesh>

      {/* Layer 4: Volumetric 3D Obsidian Chassis Block */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[3.34, 4.44, 0.16]} />
        <meshPhysicalMaterial
          color="#0E0D0C"
          roughness={0.3}
          metalness={0.6}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
        />
      </mesh>

      {/* Layer 5: True Volumetric 3D Relief Model Mesh (160x160 Displaced Vertex Grid) */}
      <mesh
        ref={meshRef}
        geometry={volumetricGeometry}
        position={[0, 0, 0.02]}
        onClick={handleCardClick}
      >
        <meshPhysicalMaterial
          ref={matRef}
          map={textures[activeIdx]}
          displacementMap={depthTexture}
          displacementScale={0.08}
          metalness={0.2}
          roughness={0.25}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
          reflectivity={0.92}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layer 6: 1px Metallic Crimson Bevel Border Frame Enclosure */}
      <lineSegments ref={borderRef} position={[0, 0, 0.1]}>
        <edgesGeometry args={[new THREE.BoxGeometry(3.34, 4.44, 0.2)]} />
        <lineBasicMaterial color="#FF2D2D" linewidth={2.0} transparent opacity={0.85} />
      </lineSegments>
    </group>
  );
}
