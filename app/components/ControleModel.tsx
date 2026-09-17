"use client";

import { useRef, useMemo } from "react";
import { Group, Object3D } from "three";
import { useGLTF } from "@react-three/drei";

/**
 * Modelo 3D real carregado a partir do arquivo .glb.
 * Sem rotação idle — a câmera do ScrollCamera já controla toda a animação.
 * A cena é clonada para evitar que o React Strict Mode ou o Fast Refresh 
 * do Next.js destruam os materiais (bug conhecido do useGLTF).
 */
export default function ControleModel() {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF("/models/controle1.glb");

  // Clonagem profunda da cena. Isso garante que a desmontagem e remontagem
  // rápida do componente não destrua a referência interna do Three.js.
  // Também aplicamos a desabilitação de frustum culling no clone.
  const clonedScene = useMemo(() => {
    const clone = scene.clone();
    clone.traverse((child: Object3D) => {
      if ("isMesh" in child && child.isMesh) {
        child.frustumCulled = false;
      }
    });
    return clone;
  }, [scene]);

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <primitive object={clonedScene} scale={3} dispose={null} />
    </group>
  );
}

useGLTF.preload("/models/controle1.glb");
