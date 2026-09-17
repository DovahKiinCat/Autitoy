"use client";

import { useCallback, useRef, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import ControleModel from "./ControleModel";
import ScrollCamera from "./ScrollCamera";
import Hotspot from "./Hotspot";

const HOTSPOTS = [
  {
    id: "botoes",
    position: [0.90, 0.72, 0.48] as [number, number, number],
    title: "Controles de Botão",
    description:
      "8 botões táteis projetados para acessibilidade. Cada botão possui feedback sonoro e configurável.",
    visibleRange: [0.18, 0.38] as [number, number],
  },
  {
    id: "tela",
    position: [-0.01, 0.87, -0.18] as [number, number, number],
    title: "Matriz de LED 8-bit",
    description:
      "Display de LED de resolução 8-bit para exibição de padrões visuais com cores em alto contraste.",
    visibleRange: [0.42, 0.62] as [number, number],
  },
  {
    id: "alto-falante",
    position: [-0.10, 0.69, 0.4] as [number, number, number],
    title: "Alto-falante Integrado",
    description:
      "Alto-falante embutido para feedback sonoro claro. Reproduz tons, melodias e indicações sonoras para o usuário.",
    visibleRange: [0.67, 0.85] as [number, number],
  },
  {
    id: "ergonomia",
    position: [1.38, 0.60, 0.84] as [number, number, number],
    title: "Design Ergonômico",
    description:
      "Grips laterais curvados projetados para mãos de diferentes tamanhos, garantindo conforto durante o uso.",
    visibleRange: [0.88, 1.0] as [number, number],
  },
];

export default function ModelViewer() {
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  /**
   * Ref para rastrear se o container de scroll está visível na viewport.
   * O Canvas só deve renderizar os Hotspots quando o container está visível,
   * evitando que os <Html> do drei causem reflows fora de contexto.
   */
  const isInViewRef = useRef(true);

  const handleProgressChange = useCallback((progress: number) => {
    const active = HOTSPOTS.find(
      (h) => progress >= h.visibleRange[0] && progress <= h.visibleRange[1]
    );
    setActiveHotspotId(active ? active.id : null);
  }, []);

  const handleVisibilityChange = useCallback((inView: boolean) => {
    isInViewRef.current = inView;
    if (!inView) {
      setActiveHotspotId(null);
    }
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 1.0, 10], fov: 45, near: 0.001, far: 2000 }}
      style={{ width: "100%", height: "100%", background: "#0a0a14" }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "default",
        preserveDrawingBuffer: false,
      }}
      onCreated={({ gl }) => {
        const dom = gl.domElement;
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          console.warn("⚠️ WebGL Context Lost! preventDefault() ativado para permitir restauração automática.");
        };
        const handleContextRestored = () => {
          console.log("✅ WebGL Context Restored com sucesso!");
        };
        dom.addEventListener("webglcontextlost", handleContextLost, false);
        dom.addEventListener("webglcontextrestored", handleContextRestored, false);
      }}
      frameloop="always"
      flat
    >
      {/* Background fixo do Canvas */}
      <color attach="background" args={["#0a0a14"]} />

      {/* Iluminação */}
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[-5, 5, 5]}
        intensity={1.0}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[3, 2, -3]} intensity={0.4} />
      <pointLight position={[0, 3, 0]} intensity={0.3} />

      {/* Recursos Assíncronos 3D (Modelo e Ambiente HDR) protegidos por Suspense */}
      <Suspense fallback={null}>
        <Environment preset="city" />
        <ControleModel />
      </Suspense>

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={8}
        blur={2}
        resolution={512}
        far={10}
      />

      {/* Controlador de câmera por scroll */}
      <ScrollCamera
        scrollContainerId="scroll-3d-container"
        onProgressChange={handleProgressChange}
        onVisibilityChange={handleVisibilityChange}
      />

      {/* Hotspots informativos com as novas coordenadas */}
      {HOTSPOTS.map((hotspot) => (
        <Hotspot
          key={hotspot.id}
          position={hotspot.position}
          title={hotspot.title}
          description={hotspot.description}
          visible={activeHotspotId === hotspot.id}
        />
      ))}
    </Canvas>
  );
}
