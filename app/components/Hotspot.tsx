"use client";

import { Html } from "@react-three/drei";

interface HotspotProps {
  /** Posição 3D [x, y, z] onde o hotspot será ancorado */
  position: [number, number, number];
  /** Título exibido no card */
  title: string;
  /** Descrição exibida no card */
  description: string;
  /** Se true, o hotspot está visível (controlado pelo scroll) */
  visible: boolean;
}

/**
 * Componente que ancora um popup HTML em um ponto 3D específico.
 * Inclui um círculo pulsante e um card de texto com glassmorphism.
 */
export default function Hotspot({
  position,
  title,
  description,
  visible,
}: HotspotProps) {
  return (
    <Html
      position={position}
      center
      distanceFactor={5}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.8)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        pointerEvents: visible ? "auto" : "none",
      }}
    >
      <div className="hotspot-wrapper">
        {/* Círculo pulsante */}
        <div className="hotspot-ring">
          <div className="hotspot-ring-inner" />
        </div>

        {/* Card de informação */}
        <div className="hotspot-card">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
    </Html>
  );
}
