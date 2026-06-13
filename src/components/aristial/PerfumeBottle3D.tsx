'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function PerfumeBottle() {
  const bottleRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const goldMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.9,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    envMapIntensity: 2.5,
  }), []);

  const glassMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1a1a1a'),
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.92,
    thickness: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    ior: 1.5,
    envMapIntensity: 1.5,
    transparent: true,
    opacity: 0.85,
  }), []);

  const liquidMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.6,
    roughness: 0.2,
    transmission: 0.3,
    thickness: 2,
    clearcoat: 0.8,
    envMapIntensity: 2,
    transparent: true,
    opacity: 0.7,
  }), []);

  // Pre-create geometries
  const bodyGeo = useMemo(() => new THREE.CylinderGeometry(0.4, 0.45, 1.6, 32), []);
  const neckGeo = useMemo(() => new THREE.CylinderGeometry(0.15, 0.22, 0.5, 32), []);
  const capGeo = useMemo(() => new THREE.CylinderGeometry(0.18, 0.16, 0.35, 32), []);
  const capTopGeo = useMemo(() => new THREE.SphereGeometry(0.14, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), []);
  const ringGeo1 = useMemo(() => new THREE.TorusGeometry(0.35, 0.02, 16, 48), []);
  const ringGeo2 = useMemo(() => new THREE.TorusGeometry(0.17, 0.015, 16, 48), []);
  const liquidGeo = useMemo(() => new THREE.CylinderGeometry(0.35, 0.4, 1.0, 32), []);
  const bottomGeo = useMemo(() => new THREE.CircleGeometry(0.45, 32), []);
  const reflectionGeo = useMemo(() => new THREE.CircleGeometry(0.6, 32), []);
  const reflectionMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#D4AF37',
    metalness: 0.95,
    roughness: 0.05,
    transparent: true,
    opacity: 0.15,
  }), []);

  const particleCount = 200;
  const particleGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const particleMaterial = useMemo(() => new THREE.PointsMaterial({
    size: 0.015,
    color: '#D4AF37',
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  }), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (bottleRef.current) {
      bottleRef.current.rotation.y = Math.sin(t * 0.3) * 0.15 + state.pointer.x * 0.3;
      bottleRef.current.rotation.x = Math.sin(t * 0.2) * 0.05 + state.pointer.y * -0.1;
    }
    if (liquidRef.current) {
      liquidRef.current.position.y = Math.sin(t * 0.5) * 0.05 + 0.15;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.02;
      particlesRef.current.rotation.x = Math.sin(t * 0.1) * 0.05;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={bottleRef} scale={1.8}>
        {/* Bottle Body */}
        <mesh material={glassMaterial} geometry={bodyGeo} />
        {/* Bottle Neck */}
        <mesh material={glassMaterial} position={[0, 1.05, 0]} geometry={neckGeo} />
        {/* Gold Cap */}
        <mesh material={goldMaterial} position={[0, 1.4, 0]} geometry={capGeo} />
        {/* Cap Top */}
        <mesh material={goldMaterial} position={[0, 1.6, 0]} geometry={capTopGeo} />
        {/* Gold Ring at base of neck */}
        <mesh material={goldMaterial} position={[0, 0.8, 0]} geometry={ringGeo1} />
        {/* Gold Ring at cap base */}
        <mesh material={goldMaterial} position={[0, 1.22, 0]} geometry={ringGeo2} />
        {/* Liquid inside */}
        <mesh ref={liquidRef} material={liquidMaterial} position={[0, 0.15, 0]} geometry={liquidGeo} />
        {/* Bottom plate */}
        <mesh material={goldMaterial} position={[0, -0.82, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={bottomGeo} />
        {/* Light reflection on surface */}
        <mesh position={[0, -0.83, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={reflectionGeo} material={reflectionMat} />
      </group>

      {/* Gold Particles */}
      <points ref={particlesRef} geometry={particleGeometry} material={particleMaterial} />
    </Float>
  );
}

function GoldSmoke() {
  const smokeRef = useRef<THREE.Points>(null);
  const smokeCount = 150;

  const smokeGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(smokeCount * 3);
    for (let i = 0; i < smokeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 4;
      positions[i * 3 + 1] = Math.random() * 4 - 1;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const smokeMaterial = useMemo(() => new THREE.PointsMaterial({
    size: 0.04,
    color: '#D4AF37',
    transparent: true,
    opacity: 0.15,
    sizeAttenuation: true,
  }), []);

  useFrame((state) => {
    if (smokeRef.current) {
      smokeRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      const positions = smokeRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < smokeCount; i++) {
        positions[i * 3 + 1] += 0.002;
        if (positions[i * 3 + 1] > 3) {
          positions[i * 3 + 1] = -1;
        }
      }
      smokeRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return <points ref={smokeRef} geometry={smokeGeometry} material={smokeMaterial} />;
}

export default function PerfumeBottle3D() {
  return (
    <div className="w-full h-full canvas-container">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.15} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#FAFAFA" />
        <directionalLight position={[-3, 3, -3]} intensity={0.3} color="#D4AF37" />
        <pointLight position={[0, 2, 3]} intensity={0.6} color="#D4AF37" distance={10} />
        <pointLight position={[0, -1, 2]} intensity={0.2} color="#C9A26D" distance={8} />
        <spotLight
          position={[0, 5, 0]}
          angle={0.3}
          penumbra={1}
          intensity={0.4}
          color="#FAFAFA"
        />
        <PerfumeBottle />
        <GoldSmoke />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}