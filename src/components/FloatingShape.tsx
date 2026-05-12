"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Shape() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ pointer }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += (pointer.y * 0.1 - meshRef.current.rotation.x) * 0.02;
      meshRef.current.rotation.y += (pointer.x * 0.1 - meshRef.current.rotation.y) * 0.02;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} scale={1.8}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial
          color="#E8B4B8"
          emissive="#E8B4B8"
          emissiveIntensity={0.15}
          roughness={0.3}
          metalness={0.1}
          distort={0.1}
          speed={1.5}
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

export default function FloatingShape() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#E8B4B8" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#A8D5BA" />
        <Shape />
      </Canvas>
    </div>
  );
}
