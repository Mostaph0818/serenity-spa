"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Float, Environment } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CrystalCluster({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { scene } = useGLTF("/models/crystal_cluster.glb");
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#E8B4B8"),
            emissive: new THREE.Color("#E8B4B8"),
            emissiveIntensity: 0.3,
            metalness: 0.7,
            roughness: 0.2,
            transparent: true,
            opacity: 0.9,
            envMapIntensity: 1,
          });
        }
      });
    }
  }, []);

  useFrame(() => {
    if (ref.current) {
      const p = scrollProgress.current;
      ref.current.position.y = -1 + p * 2;
      ref.current.rotation.y = p * Math.PI * 2;
      ref.current.rotation.x = Math.sin(p * Math.PI) * 0.3;
      ref.current.scale.setScalar(0.8 + p * 0.4);
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
      <primitive ref={ref} object={scene} scale={0.8} position={[0, -1, 0]} />
    </Float>
  );
}

function SolarPattern({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { scene } = useGLTF("/models/solar_pattern.glb");
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#D4AF37"),
            emissive: new THREE.Color("#D4AF37"),
            emissiveIntensity: 0.2,
            metalness: 0.8,
            roughness: 0.3,
            transparent: true,
            opacity: 0.6,
            wireframe: false,
          });
        }
      });
    }
  }, []);

  useFrame(() => {
    if (ref.current) {
      const p = scrollProgress.current;
      ref.current.position.y = -2 + p * 3;
      ref.current.rotation.z = p * Math.PI;
      ref.current.scale.setScalar(0.5 + p * 0.6);
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.5}>
      <primitive ref={ref} object={scene} scale={0.5} position={[3, -2, -3]} />
    </Float>
  );
}

function CrystalBase({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { scene } = useGLTF("/models/crystal_base.glb");
  const ref = useRef<THREE.Group>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#A8D5BA"),
            emissive: new THREE.Color("#A8D5BA"),
            emissiveIntensity: 0.2,
            metalness: 0.5,
            roughness: 0.3,
            transparent: true,
            opacity: 0.7,
          });
        }
      });
    }
  }, []);

  useFrame(() => {
    if (ref.current) {
      const p = scrollProgress.current;
      ref.current.position.x = -2.5 + p * 1.5;
      ref.current.position.y = -1.5 + p * 2.5;
      ref.current.rotation.y = p * Math.PI * 3;
      ref.current.scale.setScalar(0.6 + p * 0.3);
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <primitive ref={ref} object={scene} scale={0.6} position={[-2.5, -1.5, -2]} />
    </Float>
  );
}

function FloatingFlowers({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  const { scene } = useGLTF("/models/flower.glb");
  const flowers = useRef<THREE.Group[]>([]);
  const count = 8;

  useEffect(() => {
    if (!scene) return;
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color("#E8B4B8"),
          emissive: new THREE.Color("#E8B4B8"),
          emissiveIntensity: 0.1,
          metalness: 0.2,
          roughness: 0.4,
          transparent: true,
          opacity: 0.5,
        });
      }
    });
  }, []);

  useFrame(({ clock }) => {
    flowers.current.forEach((f, i) => {
      if (!f) return;
      const p = scrollProgress.current;
      const angle = (i / count) * Math.PI * 2 + p * Math.PI;
      const radius = 3 + p * 2;
      f.position.x = Math.cos(angle) * radius;
      f.position.z = Math.sin(angle) * radius - 2;
      f.position.y = Math.sin(clock.elapsedTime * 0.3 + i) * 0.5 + p * 2 - 1;
      f.rotation.y += 0.01;
    });
  });

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <primitive
          key={i}
          ref={(el: THREE.Group | null) => { if (el) flowers.current[i] = el; }}
          object={scene.clone()}
          scale={0.3}
        />
      ))}
    </>
  );
}

function SceneContent({ scrollProgress }: { scrollProgress: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#E8B4B8" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#A8D5BA" />
      <directionalLight position={[0, 5, 5]} intensity={0.5} />
      <Environment preset="night" />
      <CrystalCluster scrollProgress={scrollProgress} />
      <SolarPattern scrollProgress={scrollProgress} />
      <CrystalBase scrollProgress={scrollProgress} />
      <FloatingFlowers scrollProgress={scrollProgress} />
    </>
  );
}

export default function ModelScene3D() {
  const scrollProgress = useRef(0);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => { scrollProgress.current = self.progress; },
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true }}>
        <SceneContent scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
