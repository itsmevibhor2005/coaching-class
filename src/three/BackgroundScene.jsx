import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function BackgroundScene() {
  const pointsRef = useRef();
  
  // Generate random particles
  const particleCount = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5; // z
    }
    return pos;
  }, [particleCount]);

  // Handle mouse parallax globally since canvas has pointer-events-none
  const mouse = useRef({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize to -1 to 1
      targetMouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    // Smoothly interpolate mouse position for parallax
    mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, (targetMouse.current.x * Math.PI) / 10, 0.05);
    mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, (targetMouse.current.y * Math.PI) / 10, 0.05);

    if (pointsRef.current) {
      pointsRef.current.rotation.y = mouse.current.x;
      pointsRef.current.rotation.x = -mouse.current.y;
      
      // Idle slow rotation
      pointsRef.current.rotation.z += delta * 0.02;
    }
  });

  return (
    <>
      {/* Ambient lighting is minimal for space/particles */}
      <ambientLight intensity={0.1} />
      
      {/* Particles */}
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#d4af37" // Gold
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
        />
      </Points>
      
      {/* Floating Abstract Shapes */}
      <mesh position={[-4, 2, -5]} rotation={[0.5, 0.2, 0.1]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#1a1a24" wireframe opacity={0.3} transparent />
      </mesh>
      
      <mesh position={[5, -3, -8]} rotation={[-0.5, 0.8, 0.4]}>
        <icosahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#3b82f6" wireframe opacity={0.2} transparent />
      </mesh>
    </>
  );
}
