"use client";

import { Component, ReactNode, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import ParticleField from "./ParticleField";
import DepthMappedPortraitCard from "./DepthMappedPortraitCard";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("WebGL Context unavailable or lost:", error?.message || error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, rgba(169,14,2,0.4), transparent 70%)",
              filter: "blur(80px)",
            }}
          />
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Editorial Studio 3D Canvas Scene
 * 
 * Features:
 * - Depth-mapped 3D portrait card experience with user photo.
 * - Studio lighting rig with directional key light (#FFFBD4) & crimson fill (#A90E02).
 * - Interactive cursor-driven specular highlights and 60 FPS performance.
 */
export default function Scene() {
  return (
    <div className="absolute inset-0 z-10 w-full h-full pointer-events-none">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 48 }}
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: false,
          }}
          style={{ width: "100%", height: "100%", pointerEvents: "auto" }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleContextLost = (e: Event) => {
              e.preventDefault();
              console.warn("WebGL context lost on Canvas.");
            };
            canvas.addEventListener("webglcontextlost", handleContextLost, false);
          }}
        >
          <Suspense fallback={null}>
            {/* Editorial Studio Lighting Rig */}
            <ambientLight intensity={0.5} color="#0E0D0C" />
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFFBD4" />
            <pointLight position={[-4, -3, -2]} intensity={2.0} color="#A90E02" />

            {/* Depth-Mapped 3D Portrait Card & Particle Field */}
            <DepthMappedPortraitCard />
            <ParticleField count={400} />

            <Preload all />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
