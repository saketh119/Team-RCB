// @ts-nocheck
"use client";

import { Line, OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export default function Scene({ angle, velocity, gravity, time }) {
  const sphereRef = useRef();

  const rad = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(rad);
  const vy = velocity * Math.sin(rad);

  const points = useMemo(() => {
    const p = [];
    for (let t = 0; t <= 10; t += 0.05) {
      const x = vx * t;
      const y = vy * t - 0.5 * gravity * t * t;
      if (y < 0) break;
      p.push([x, y, 0]);
    }
    return p;
  }, [angle, velocity, gravity]);

  useFrame(() => {
    if (!sphereRef.current) return;

    const x = vx * time;
    const y = vy * time - 0.5 * gravity * time * time;

    if (y >= 0) {
      sphereRef.current.position.set(x, y, 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 5]} intensity={1} />
      <gridHelper args={[40, 40]} />

      <Line points={points} color="#00d4ff" lineWidth={2} />

      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#ff9800" />
      </mesh>

      <OrbitControls />
    </>
  );
}
