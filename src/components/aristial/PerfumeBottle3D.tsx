'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

function LuxuryPerfumeBottle() {
  const groupRef = useRef<THREE.Group>(null);
  const liquidRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  // === BOTTLE PROFILE (LatheGeometry) ===
  // Create a realistic luxury perfume bottle silhouette
  const bottleProfile = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 80;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      let radius: number;

      if (t < 0.02) {
        // Very bottom - flat base
        radius = 0.42;
      } else if (t < 0.05) {
        // Base edge - slight bevel
        const bt = (t - 0.02) / 0.03;
        radius = 0.42 - bt * 0.01;
      } else if (t < 0.08) {
        // Lower body transition
        const bt = (t - 0.05) / 0.03;
        radius = 0.41 + bt * 0.01;
      } else if (t < 0.55) {
        // Main body - subtle curves (wider in middle)
        const bt = (t - 0.08) / 0.47;
        const curve = Math.sin(bt * Math.PI) * 0.035;
        radius = 0.42 + curve;
      } else if (t < 0.62) {
        // Shoulder transition - starts narrowing
        const bt = (t - 0.55) / 0.07;
        const ease = bt * bt * (3 - 2 * bt); // smoothstep
        radius = 0.42 + Math.sin(1 * Math.PI) * 0.035 - ease * 0.2;
      } else if (t < 0.68) {
        // Shoulder to neck
        const bt = (t - 0.62) / 0.06;
        const ease = bt * bt;
        radius = 0.255 - ease * 0.11;
      } else if (t < 0.85) {
        // Neck - straight and thin
        const bt = (t - 0.68) / 0.17;
        radius = 0.145 - Math.sin(bt * Math.PI * 0.5) * 0.005;
      } else if (t < 0.88) {
        // Neck flange (lip)
        const bt = (t - 0.85) / 0.03;
        radius = 0.14 + Math.sin(bt * Math.PI) * 0.025;
      } else if (t < 0.90) {
        // Cap seat
        const bt = (t - 0.88) / 0.02;
        radius = 0.14 + (1 - bt) * 0.02;
      } else {
        // Cap area (slightly wider than neck top)
        radius = 0.16;
      }

      points.push(new THREE.Vector2(Math.max(0.001, radius), t * 2.8 - 1.4));
    }

    return points;
  }, []);

  const bottleGeo = useMemo(() => new THREE.LatheGeometry(bottleProfile, 64), [bottleProfile]);

  // Liquid fill - slightly smaller than bottle interior
  const liquidProfile = useMemo(() => {
    const points: THREE.Vector2[] = [];
    const segments = 40;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      let radius: number;

      if (t < 0.02) {
        radius = 0.38;
      } else if (t < 0.55) {
        const bt = (t - 0.02) / 0.53;
        const curve = Math.sin(bt * Math.PI) * 0.03;
        radius = 0.38 + curve;
      } else if (t < 0.62) {
        const bt = (t - 0.55) / 0.07;
        const ease = bt * bt * (3 - 2 * bt);
        radius = 0.38 + Math.sin(1 * Math.PI) * 0.03 - ease * 0.18;
      } else {
        break; // Stop at shoulder
      }

      // Liquid fills bottom 65% of bottle
      const y = t * 2.8 - 1.4;
      if (y > 0.35) break;
      points.push(new THREE.Vector2(Math.max(0.001, radius), y));
    }

    return points;
  }, []);

  const liquidGeo = useMemo(() => {
    if (liquidProfile.length < 3) return new THREE.CylinderGeometry(0.35, 0.38, 1.0, 32);
    return new THREE.LatheGeometry(liquidProfile, 64);
  }, [liquidProfile]);

  // Gold cap using lathe
  const capProfile = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.001, 1.35),
      new THREE.Vector2(0.16, 1.35),
      new THREE.Vector2(0.165, 1.36),
      new THREE.Vector2(0.18, 1.38),
      new THREE.Vector2(0.19, 1.42),
      new THREE.Vector2(0.185, 1.48),
      new THREE.Vector2(0.175, 1.52),
      new THREE.Vector2(0.16, 1.55),
      new THREE.Vector2(0.14, 1.57),
      new THREE.Vector2(0.12, 1.58),
      new THREE.Vector2(0.001, 1.58),
    ];
    return points;
  }, []);

  const capGeo = useMemo(() => new THREE.LatheGeometry(capProfile, 48), [capProfile]);

  // Gold ring geometries
  const ringGeo1 = useMemo(() => new THREE.TorusGeometry(0.42, 0.008, 12, 64), []);
  const ringGeo2 = useMemo(() => new THREE.TorusGeometry(0.145, 0.005, 12, 48), []);

  // Label plate
  const labelGeo = useMemo(() => new THREE.PlaneGeometry(0.55, 0.7), []);

  // Materials
  const glassMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#0a0a0a'),
    metalness: 0.0,
    roughness: 0.02,
    transmission: 0.95,
    thickness: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    ior: 1.52,
    envMapIntensity: 2.0,
    transparent: true,
    opacity: 0.9,
    side: THREE.DoubleSide,
    specularIntensity: 1,
    specularColor: new THREE.Color('#ffffff'),
  }), []);

  const goldMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.95,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 3.0,
    reflectivity: 1,
  }), []);

  const liquidMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.3,
    roughness: 0.1,
    transmission: 0.4,
    thickness: 3.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    ior: 1.35,
    envMapIntensity: 2.5,
    transparent: true,
    opacity: 0.85,
    emissive: new THREE.Color('#D4AF37'),
    emissiveIntensity: 0.05,
  }), []);

  const labelMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#D4AF37'),
    metalness: 0.8,
    roughness: 0.3,
    transparent: true,
    opacity: 0.12,
    envMapIntensity: 1.5,
  }), []);

  // Particles
  const particleCount = 300;
  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      // Distribute in a spherical shell around the bottle
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 2.5;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) - 0.2;
      positions[i * 3 + 2] = r * Math.cos(phi);
      sizes[i] = Math.random() * 0.02 + 0.005;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    return geo;
  }, []);

  const particleMat = useMemo(() => new THREE.PointsMaterial({
    size: 0.018,
    color: '#D4AF37',
    transparent: true,
    opacity: 0.5,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), []);

  // Pedestal / reflection surface
  const pedestalGeo = useMemo(() => new THREE.CylinderGeometry(0.8, 0.85, 0.04, 64), []);
  const pedestalMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#0a0a0a',
    metalness: 0.95,
    roughness: 0.05,
    envMapIntensity: 2,
  }), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.2 + state.pointer.x * 0.4;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.03 + state.pointer.y * -0.08;
    }
    if (liquidRef.current) {
      liquidRef.current.position.y = Math.sin(t * 0.4) * 0.03;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.015;
    }
    if (glowRef.current) {
      glowRef.current.intensity = 0.4 + Math.sin(t * 0.8) * 0.15;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.25}>
      <group ref={groupRef} scale={1.1}>
        {/* Bottle Body */}
        <mesh geometry={bottleGeo} material={glassMat} />

        {/* Liquid inside */}
        <mesh ref={liquidRef} geometry={liquidGeo} material={liquidMat} />

        {/* Gold Cap */}
        <mesh geometry={capGeo} material={goldMat} />

        {/* Gold ring at base of neck */}
        <mesh geometry={ringGeo1} material={goldMat} position={[0, 0.52, 0]} rotation={[Math.PI / 2, 0, 0]} />

        {/* Gold ring at neck lip */}
        <mesh geometry={ringGeo2} material={goldMat} position={[0, 1.34, 0]} rotation={[Math.PI / 2, 0, 0]} />

        {/* Label on front of bottle */}
        <mesh geometry={labelGeo} material={labelMat} position={[0, -0.1, 0.39]} />

        {/* ARISTIAL text label (thin gold strip) */}
        <mesh position={[0, -0.1, 0.401]}>
          <planeGeometry args={[0.4, 0.015]} />
          <meshBasicMaterial color="#D4AF37" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0, -0.16, 0.401]}>
          <planeGeometry args={[0.15, 0.008]} />
          <meshBasicMaterial color="#D4AF37" transparent opacity={0.35} />
        </mesh>

        {/* Pedestal / reflective surface */}
        <mesh geometry={pedestalGeo} material={pedestalMat} position={[0, -1.42, 0]} />

        {/* Soft glow underneath */}
        <pointLight ref={glowRef} position={[0, -1.3, 0]} intensity={0.4} color="#D4AF37" distance={3} decay={2} />
      </group>

      {/* Floating Gold Particles */}
      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </Float>
  );
}

export default function PerfumeBottle3D() {
  return (
    <div className="w-full h-full canvas-container">
      <Canvas
        camera={{ position: [0, 0.3, 4.5], fov: 32 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        style={{ background: 'transparent' }}
        dpr={[1, Math.min(2, typeof window !== 'undefined' ? window.devicePixelRatio : 1)]}
      >
        {/* Ambient fill */}
        <ambientLight intensity={0.08} />

        {/* Key light - main illumination from upper right */}
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.0}
          color="#FFF8E7"
          castShadow={false}
        />

        {/* Fill light - softer from left */}
        <directionalLight
          position={[-4, 3, -2]}
          intensity={0.3}
          color="#D4AF37"
        />

        {/* Rim light - from behind for edge definition */}
        <directionalLight
          position={[0, 2, -5]}
          intensity={0.5}
          color="#FAFAFA"
        />

        {/* Gold accent light from below */}
        <pointLight position={[0, -2, 2]} intensity={0.4} color="#D4AF37" distance={8} decay={2} />

        {/* Warm top light */}
        <pointLight position={[2, 4, 2]} intensity={0.3} color="#C9A26D" distance={10} decay={2} />

        {/* Subtle rose accent */}
        <spotLight
          position={[-3, 1, 3]}
          angle={0.4}
          penumbra={1}
          intensity={0.15}
          color="#C9A26D"
          distance={12}
        />

        <LuxuryPerfumeBottle />
        <Environment preset="night" environmentIntensity={0.8} />
      </Canvas>
    </div>
  );
}