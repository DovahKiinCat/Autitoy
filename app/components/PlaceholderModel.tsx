"use client";

import { useRef } from "react";
import { Group } from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Modelo placeholder temporário que simula o formato do controle AutiToy.
 * Substitua este componente pelo modelo .glb real quando disponível.
 *
 * Estrutura:
 * - Corpo principal (box arredondado)
 * - Grips laterais (cilindros)
 * - Botões (esferas pequenas)
 * - Tela (box plano)
 * - Alto-falante (cilindro plano com grade)
 */
export default function PlaceholderModel() {
  const groupRef = useRef<Group>(null);

  // Rotação sutil de idle
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* ===== CORPO PRINCIPAL ===== */}
      <mesh position={[0, 0, 0]} castShadow>
        <boxGeometry args={[3, 1.2, 0.6]} />
        <meshStandardMaterial color="#4a4a5a" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* ===== GRIP ESQUERDO ===== */}
      <mesh position={[-1.7, -0.3, 0]} rotation={[0, 0, 0.3]} castShadow>
        <cylinderGeometry args={[0.35, 0.3, 1.2, 16]} />
        <meshStandardMaterial color="#3a3a4a" roughness={0.7} metalness={0.05} />
      </mesh>

      {/* ===== GRIP DIREITO ===== */}
      <mesh position={[1.7, -0.3, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.35, 0.3, 1.2, 16]} />
        <meshStandardMaterial color="#3a3a4a" roughness={0.7} metalness={0.05} />
      </mesh>

      {/* ===== TELA (LED MATRIX) ===== */}
      <mesh position={[-0.5, 0.25, 0.31]} castShadow>
        <boxGeometry args={[0.9, 0.45, 0.02]} />
        <meshStandardMaterial
          color="#1a1a2e"
          roughness={0.2}
          metalness={0.5}
          emissive="#2a2a5e"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Borda da tela */}
      <mesh position={[-0.5, 0.25, 0.305]}>
        <boxGeometry args={[0.95, 0.5, 0.01]} />
        <meshStandardMaterial color="#5a5a6a" roughness={0.5} metalness={0.2} />
      </mesh>

      {/* ===== BOTÕES (6 botões em grid 2x3) ===== */}
      {[
        [0.3, 0.15, 0.31],
        [0.7, 0.15, 0.31],
        [1.1, 0.15, 0.31],
        [0.3, -0.2, 0.31],
        [0.7, -0.2, 0.31],
        [1.1, -0.2, 0.31],
      ].map((pos, i) => (
        <mesh key={`btn-${i}`} position={pos as [number, number, number]} castShadow>
          <boxGeometry args={[0.28, 0.25, 0.08]} />
          <meshStandardMaterial color="#6366f1" roughness={0.4} metalness={0.2} />
        </mesh>
      ))}

      {/* ===== ALTO-FALANTE ===== */}
      <mesh position={[-0.5, -0.25, 0.31]}>
        <circleGeometry args={[0.18, 24]} />
        <meshStandardMaterial color="#2a2a3a" roughness={0.8} />
      </mesh>
      {/* Grade do alto-falante */}
      {[0, 60, 120].map((angle) => (
        <mesh
          key={`spk-${angle}`}
          position={[-0.5, -0.25, 0.315]}
          rotation={[0, 0, (angle * Math.PI) / 180]}
        >
          <boxGeometry args={[0.32, 0.015, 0.005]} />
          <meshStandardMaterial color="#5a5a6a" />
        </mesh>
      ))}

      {/* ===== DIAL / KNOB (lateral direita superior) ===== */}
      <mesh position={[1.51, 0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
        <meshStandardMaterial color="#555566" roughness={0.5} metalness={0.3} />
      </mesh>
    </group>
  );
}
