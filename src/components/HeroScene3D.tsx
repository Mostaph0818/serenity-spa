"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Shapes() {
  const groupRef = useRef<THREE.Group>(null);
  const shape1 = useRef<THREE.Mesh>(null);
  const shape2 = useRef<THREE.Mesh>(null);

  useFrame(({ pointer }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.3 - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += (-pointer.y * 0.2 - groupRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={2}>
        <mesh ref={shape1} position={[-2, 0.5, 0]}>
          <icosahedronGeometry args={[1.2, 0]} />
          <MeshDistortMaterial
            color="#E8B4B8" emissive="#E8B4B8" emissiveIntensity={0.2}
            roughness={0.2} metalness={0.3}
            distort={0.15} speed={2}
            transparent opacity={0.9}
          />
        </mesh>
      </Float>

      <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
        <mesh ref={shape2} position={[2.5, -1, -1]}>
          <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
          <MeshDistortMaterial
            color="#A8D5BA" emissive="#A8D5BA" emissiveIntensity={0.15}
            roughness={0.3} metalness={0.1}
            distort={0.1} speed={1.5}
            transparent opacity={0.8}
          />
        </mesh>
      </Float>

      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-0.5, -2, -2]}>
          <octahedronGeometry args={[0.6, 0]} />
          <MeshDistortMaterial
            color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.1}
            roughness={0.4} metalness={0.6}
            distort={0.05} speed={1}
            transparent opacity={0.6}
          />
        </mesh>
      </Float>
    </group>
  );
}

function ParticleField() {
  const count = 200;
  const ref = useRef<THREE.Points>(null);
  const time = useRef(0);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
      sz[i] = Math.random() * 0.06 + 0.02;
    }
    return [pos, sz];
  }, []);

  useFrame((_s, delta) => {
    time.current += delta;
    if (ref.current) {
      const p = ref.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        p[i * 3 + 1] += Math.sin(time.current * 0.5 + i) * 0.002;
        p[i * 3] += Math.cos(time.current * 0.3 + i * 0.7) * 0.002;
      }
      ref.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    g.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    return g;
  }, []);

  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.05} color="#E8B4B8" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function HeroScene3D() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#E8B4B8" />
        <pointLight position={[-5, -5, -5]} intensity={0.8} color="#A8D5BA" />
        <directionalLight position={[0, 5, 5]} intensity={0.5} />
        <Shapes />
        <ParticleField />
      </Canvas>
    </div>
  );
}
