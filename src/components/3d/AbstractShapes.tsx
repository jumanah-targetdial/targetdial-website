"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Torus, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

function RotatingTorusKnot() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
      <TorusKnot
        ref={meshRef}
        args={[1, 0.3, 128, 32]}
        position={[0, 0, 0]}
        scale={0.8}
      >
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4f46e5"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          wireframe
        />
      </TorusKnot>
    </Float>
  );
}

function OrbitingTorus({ radius, speed, offset, color }: { radius: number; speed: number; offset: number; color: string }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime * speed + offset;
      meshRef.current.position.x = Math.cos(t) * radius;
      meshRef.current.position.z = Math.sin(t) * radius;
      meshRef.current.position.y = Math.sin(t * 2) * 0.5;
      meshRef.current.rotation.x = t * 0.5;
    }
  });

  return (
    <group ref={meshRef}>
      <Torus args={[0.3, 0.1, 16, 32]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.7}
        />
      </Torus>
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[-5, 5, -5]} intensity={0.4} color="#6366f1" />
      <pointLight position={[5, -5, 5]} intensity={0.4} color="#3b82f6" />

      <RotatingTorusKnot />
      <OrbitingTorus radius={3} speed={0.3} offset={0} color="#3b82f6" />
      <OrbitingTorus radius={3} speed={0.3} offset={Math.PI * 0.66} color="#8b5cf6" />
      <OrbitingTorus radius={3} speed={0.3} offset={Math.PI * 1.33} color="#818cf8" />
    </>
  );
}

export function AbstractShapes() {
  return (
    <div className="absolute inset-0 -z-10 opacity-50">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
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
