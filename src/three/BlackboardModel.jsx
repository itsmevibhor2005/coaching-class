import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Plane, useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function BlackboardModel(props) {
  const group = useRef();
  
  // Slight ambient breathing rotation
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    group.current.rotation.x = Math.sin(t / 4) / 100; // very subtle
    group.current.rotation.y = Math.cos(t / 4) / 100;
  });

  const frameColor = "#1a120b"; // Dark wood
  const boardColor = "#121b16"; // Dark chalk green/black
  
  const width = 8;
  const height = 4.5;
  const frameThickness = 0.2;
  const frameDepth = 0.15;

  return (
    <group ref={group} {...props}>
      {/* Board Surface */}
      <Plane args={[width, height]} position={[0, 0, 0]} receiveShadow>
        <meshStandardMaterial 
          color={boardColor} 
          roughness={0.9} 
          metalness={0.1}
        />
      </Plane>
      
      {/* Frame Top */}
      <Box args={[width + frameThickness * 2, frameThickness, frameDepth]} position={[0, height / 2 + frameThickness / 2, 0]} castShadow>
        <meshStandardMaterial color={frameColor} roughness={0.8} />
      </Box>

      {/* Frame Bottom (Chalk Tray) */}
      <Box args={[width + frameThickness * 2, frameThickness, frameDepth * 2]} position={[0, -height / 2 - frameThickness / 2, frameDepth / 2]} castShadow>
        <meshStandardMaterial color={frameColor} roughness={0.8} />
      </Box>

      {/* Frame Left */}
      <Box args={[frameThickness, height, frameDepth]} position={[-width / 2 - frameThickness / 2, 0, 0]} castShadow>
        <meshStandardMaterial color={frameColor} roughness={0.8} />
      </Box>

      {/* Frame Right */}
      <Box args={[frameThickness, height, frameDepth]} position={[width / 2 + frameThickness / 2, 0, 0]} castShadow>
        <meshStandardMaterial color={frameColor} roughness={0.8} />
      </Box>

      {/* Chalk Piece */}
      <Box args={[0.3, 0.05, 0.05]} position={[2, -height / 2 - frameThickness / 2 + 0.05, frameDepth * 1.2]} rotation={[0, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#ffffff" roughness={1} />
      </Box>
      
      {/* Chalk Eraser */}
      <Box args={[0.6, 0.15, 0.1]} position={[-1, -height / 2 - frameThickness / 2 + 0.1, frameDepth * 1.2]} rotation={[0, -0.1, 0]} castShadow>
        <meshStandardMaterial color="#2d2d2d" roughness={0.9} />
      </Box>
    </group>
  );
}
