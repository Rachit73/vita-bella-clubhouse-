"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera, Text } from "@react-three/drei";
import * as THREE from "three";

function Monogram() {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
        meshRef.current.rotation.y = time * 0.5;
        meshRef.current.position.y = Math.sin(time) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1, 0.3, 128, 32]} />
        <MeshDistortMaterial
          color="#E2725B" // Terracotta
          speed={3}
          distort={0.4}
          radius={1}
        />
      </mesh>
    </Float>
  );
}

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#B5A642" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#005C4B" />
          
          <Suspense fallback={null}>
            <Monogram />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p className="font-sans uppercase tracking-[0.3em] text-white/40 mb-4 font-bold text-xs">
            Established 2026 • Maharashtra, India
          </p>
          <h1 className="text-7xl md:text-9xl font-serif text-white leading-tight mb-8">
            Vita <span className="text-brass italic">Bella</span>
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <a href="/apply" className="bg-white text-basalt px-10 py-4 rounded-full text-lg font-bold hover:bg-brass transition-all shadow-xl">
              Apply for Membership
            </a>
            <button className="glass text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all">
              Explore Amenities
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
         <div className="w-1 h-12 rounded-full bg-gradient-to-b from-basalt to-transparent opacity-20" />
         <span className="text-[10px] uppercase tracking-widest text-basalt/40 font-bold">Scroll to Experience</span>
      </div>
    </div>
  );
}

// Minimal framer motion mock since I'm writing multiple files
import { motion } from "framer-motion";
