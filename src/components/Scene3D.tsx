"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function MorphingShape() {
  const meshRef = useRef<THREE.Mesh>(null);
  const progress = useRef(0);

  useFrame(() => {
    if (meshRef.current) {
      const geo = meshRef.current.geometry;
      if (geo.type === "IcosahedronGeometry") {
        const positions = geo.attributes.position;
        const array = positions.array as Float32Array;
        const vec = new THREE.Vector3();

        for (let i = 0; i < positions.count; i++) {
          vec.fromBufferAttribute(positions, i);
          const len = vec.length();
          const noise = Math.sin(len * 3 + progress.current * 2) * 0.2;
          vec.normalize().multiplyScalar(1 + noise * progress.current);
          array[i * 3] = vec.x;
          array[i * 3 + 1] = vec.y;
          array[i * 3 + 2] = vec.z;
        }
        positions.needsUpdate = true;
        geo.computeVertexNormals();
      }
    }
  });

  useEffect(() => {
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
        if (meshRef.current) {
          meshRef.current.rotation.y = self.progress * Math.PI * 4;
          meshRef.current.position.y = Math.sin(self.progress * Math.PI * 2) * 0.5;
        }
      },
    });
  }, []);

  return (
    <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} scale={1.5}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color="#E8B4B8" emissive="#E8B4B8" emissiveIntensity={0.2}
          roughness={0.2} metalness={0.4}
          distort={0.2} speed={2}
          transparent opacity={0.9}
        />
      </mesh>
    </Float>
  );
}

function ScrollShapes() {
  const groupRef = useRef<THREE.Group>(null);

  const shapes = useMemo(() => [
    { pos: [-3, 2, -2] as const, color: "#A8D5BA", scale: 0.8 },
    { pos: [3, -1.5, -3] as const, color: "#D4AF37", scale: 0.6 },
    { pos: [-2, -2.5, -4] as const, color: "#E8B4B8", scale: 0.5 },
    { pos: [4, 2.5, -1] as const, color: "#A8D5BA", scale: 0.7 },
  ], []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        child.position.y += Math.sin(clock.elapsedTime * 0.5 + i * 2) * 0.003;
        child.rotation.x += 0.005;
        child.rotation.y += 0.01;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {shapes.map((s, i) => (
        <mesh key={i} position={s.pos} scale={s.scale}>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color={s.color} transparent opacity={0.3} wireframe />
        </mesh>
      ))}
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1} color="#E8B4B8" />
        <pointLight position={[-5, -5, 5]} intensity={0.5} color="#A8D5BA" />
        <MorphingShape />
        <ScrollShapes />
      </Canvas>
    </div>
  );
}
