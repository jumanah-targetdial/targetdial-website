"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, Icosahedron, Octahedron } from "@react-three/drei";
import * as THREE from "three";

function FloatingCube({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <RoundedBox
        ref={meshRef}
        position={position}
        args={[1, 1, 1]}
        radius={0.1}
        smoothness={4}
        scale={scale}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.4}
          metalness={0.6}
        />
      </RoundedBox>
    </Float>
  );
}

function FloatingIcosahedron({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.25;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <Icosahedron ref={meshRef} position={position} args={[0.8, 0]} scale={scale}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.7}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
}

function FloatingOctahedron({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.4}>
      <Octahedron ref={meshRef} position={position} args={[0.6, 0]} scale={scale}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </Octahedron>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, 5, -5]} intensity={0.4} color="#6366f1" />
      <pointLight position={[5, -5, 5]} intensity={0.4} color="#3b82f6" />

      <FloatingCube position={[-3, 2, -2]} color="#6366f1" scale={0.5} />
      <FloatingCube position={[3, -1, -1]} color="#3b82f6" scale={0.4} />
      <FloatingIcosahedron position={[2, 2, 0]} color="#8b5cf6" scale={0.6} />
      <FloatingIcosahedron position={[-2, -2, -1]} color="#818cf8" scale={0.5} />
      <FloatingOctahedron position={[0, 3, -2]} color="#4f46e5" scale={0.7} />
      <FloatingOctahedron position={[-3, 0, 0]} color="#2563eb" scale={0.5} />
    </>
  );
}

export function FloatingElements() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
