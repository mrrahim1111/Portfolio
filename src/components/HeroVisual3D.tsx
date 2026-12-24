"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

function NeuralCore({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.95 + (i % 3) * 0.12;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.28;
      outerRef.current.rotation.x += delta * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.35;
      innerRef.current.rotation.z += delta * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.35 + 1.1;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group>
      {/* Outer Glowing Wireframe Sphere */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Inner Electric Blue Core */}
      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.82, 1]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#22d3ee"
          emissiveIntensity={0.85}
          wireframe
        />
      </mesh>

      {/* Glowing Center Nucleus */}
      <mesh>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.85} />
      </mesh>

      {/* Orbiting Energy Ring */}
      <mesh ref={ringRef} rotation={[1.1, 0.2, 0]}>
        <torusGeometry args={[1.82, 0.018, 12, 72]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.7} />
      </mesh>

      {/* Particle Shell */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#22d3ee"
          size={0.045}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function HeroVisual3D() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <div className="relative w-full max-w-md rounded-2xl border border-cyan-400/40 bg-[#111430]/70 p-3 backdrop-blur-md shadow-[0_0_45px_rgba(34,211,238,0.16)]">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#272B54] bg-[radial-gradient(circle_at_center,rgba(14,72,115,0.55)_0%,rgba(7,12,32,0.92)_65%,#04050F_100%)]">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.6], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          aria-label="Abstract 3D AI-inspired glowing geometric sphere"
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[4, 4, 4]} intensity={1.8} color="#22d3ee" />
          <pointLight position={[-4, -4, 2]} intensity={1.2} color="#3b82f6" />
          <NeuralCore reducedMotion={prefersReducedMotion} />
        </Canvas>
      </div>

      <div className="mt-3 flex items-center justify-between px-2 py-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-300">
          RAHIM KHAN // 2026
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A5B4D4]">
          AI &amp; DATA SCIENCE
        </span>
      </div>
    </div>
  );
}
